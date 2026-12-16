# Requires Windows PowerShell in an interactive, non-administrative Windows session.
[CmdletBinding()]
param(
    [Parameter(Mandatory)][ValidateSet('Certificate', 'Sign')][string]$Mode,
    [string]$Request,
    [string]$OutputPath
)

$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Security

Add-Type -TypeDefinition @"
using System;
using System.Runtime.InteropServices;

public static class PdfGridHardwareProvider
{
    private const int HardwareProvider = 0x00000001;

    [DllImport("ncrypt.dll", CharSet = CharSet.Unicode)]
    private static extern int NCryptOpenStorageProvider(out IntPtr provider, string name, int flags);

    [DllImport("ncrypt.dll", CharSet = CharSet.Unicode)]
    private static extern int NCryptGetProperty(IntPtr provider, string property, out int value, int size, out int result, int flags);

    [DllImport("ncrypt.dll")]
    private static extern int NCryptFreeObject(IntPtr provider);

    public static bool IsHardware(string name)
    {
        IntPtr provider;
        if (NCryptOpenStorageProvider(out provider, name, 0) != 0) return false;
        try
        {
            int value, length;
            return NCryptGetProperty(provider, "Impl Type", out value, sizeof(int), out length, 0) == 0
                && length == sizeof(int) && (value & HardwareProvider) != 0;
        }
        finally { NCryptFreeObject(provider); }
    }
}
"@

function Get-CertificateFingerprint($Certificate) {
    $digest = [Security.Cryptography.SHA256]::Create()
    try {
        return [BitConverter]::ToString($digest.ComputeHash($Certificate.RawData)).Replace('-', '').ToLowerInvariant()
    } finally {
        $digest.Dispose()
    }
}

function Open-HardwareKey($Certificate) {
    $key = [Security.Cryptography.X509Certificates.RSACertificateExtensions]::GetRSAPrivateKey($Certificate)
    if (!$key) { throw 'O certificado precisa ter uma chave RSA acessivel no Windows.' }
    $hardware = $false
    if ($key -is [Security.Cryptography.RSACryptoServiceProvider]) {
        $hardware = $key.CspKeyContainerInfo.HardwareDevice
    } elseif ($key -is [Security.Cryptography.RSACng]) {
        $hardware = [PdfGridHardwareProvider]::IsHardware($key.Key.Provider.Provider)
    }
    if (!$hardware) {
        $key.Dispose()
        throw 'O provedor da chave selecionada nao foi identificado como hardware.'
    }
    return $key
}

function Save-ExchangeFile($Data, [string]$Path) {
    $fullPath = $ExecutionContext.SessionState.Path.GetUnresolvedProviderPathFromPSPath($Path)
    $bytes = [Text.Encoding]::UTF8.GetBytes(($Data | ConvertTo-Json -Depth 3 -Compress))
    $stream = [IO.File]::Open($fullPath, [IO.FileMode]::CreateNew)
    try {
        $stream.Write($bytes, 0, $bytes.Length)
    } finally {
        $stream.Dispose()
    }
    Write-Host "Arquivo criado em $fullPath"
}

$store = New-Object Security.Cryptography.X509Certificates.X509Store('My', 'CurrentUser')
try {
    $store.Open([Security.Cryptography.X509Certificates.OpenFlags]::ReadOnly)
    $candidates = New-Object Security.Cryptography.X509Certificates.X509Certificate2Collection
    $now = Get-Date
    foreach ($certificate in $store.Certificates) {
        if ($certificate.HasPrivateKey -and $certificate.PublicKey.Oid.Value -eq '1.2.840.113549.1.1.1' -and
            $certificate.NotBefore -le $now -and $certificate.NotAfter -ge $now) {
            [void]$candidates.Add($certificate)
        }
    }

    if ($Mode -eq 'Certificate') {
        if ($candidates.Count -eq 0) { throw 'Nenhum certificado RSA valido foi encontrado. Confira o cartao, token e driver.' }
        $selected = [Security.Cryptography.X509Certificates.X509Certificate2UI]::SelectFromCollection(
            $candidates, 'PDFGrid A3', 'Selecione o certificado do cartao ou token.',
            [Security.Cryptography.X509Certificates.X509SelectionFlag]::SingleSelection)
        if ($selected.Count -eq 0) { return }
        $certificate = $selected[0]
        $key = Open-HardwareKey $certificate
        $key.Dispose()

        $certificates = @([Convert]::ToBase64String($certificate.RawData))
        $chain = New-Object Security.Cryptography.X509Certificates.X509Chain
        try {
            $chain.ChainPolicy.RevocationMode = [Security.Cryptography.X509Certificates.X509RevocationMode]::NoCheck
            [void]$chain.Build($certificate)
            foreach ($element in ($chain.ChainElements | Select-Object -Skip 1)) {
                $certificates += [Convert]::ToBase64String($element.Certificate.RawData)
            }
        } finally {
            $chain.Dispose()
        }

        if (!$OutputPath) { $OutputPath = 'pdfgrid-a3-certificado.json' }
        Save-ExchangeFile @{ kind = 'pdfgrid-a3-certificate'; certificates = $certificates } $OutputPath
        return
    }

    if (!$Request) { throw 'Informe o arquivo JSON baixado do PDFGrid com -Request.' }
    $requestFile = Get-Item -LiteralPath $Request
    if ($requestFile.PSIsContainer -or $requestFile.Length -gt 16384) { throw 'Arquivo de solicitacao invalido.' }
    $payload = Get-Content -LiteralPath $requestFile.FullName -Raw -Encoding UTF8 | ConvertFrom-Json
    if ($payload.kind -cne 'pdfgrid-a3-request' -or
        $payload.fingerprint -isnot [string] -or $payload.fingerprint -cnotmatch '^[0-9a-f]{64}$' -or
        $payload.hash -isnot [string] -or $payload.hash -cnotmatch '^[A-Za-z0-9+/]{43}=$') {
        throw 'Arquivo de solicitacao invalido.'
    }
    $digest = [Convert]::FromBase64String($payload.hash)
    if ($digest.Length -ne 32) { throw 'O hash SHA-256 deve ter 32 bytes.' }

    $certificate = $candidates | Where-Object { (Get-CertificateFingerprint $_) -ceq $payload.fingerprint } | Select-Object -First 1
    if (!$certificate) { throw 'O certificado desta solicitacao nao esta disponivel no Windows.' }

    if (!$OutputPath) { $OutputPath = 'pdfgrid-a3-resposta.json' }
    if (Test-Path -LiteralPath $OutputPath) { throw 'O arquivo de resposta ja existe. Escolha outro nome com -OutputPath.' }

    $name = ([string]$payload.documentName) -replace '[\p{C}]', ''
    if ($name.Length -gt 200) { $name = $name.Substring(0, 200) }
    Write-Host "Documento informado pelo navegador: $name"
    Write-Host "Certificado: $($certificate.GetNameInfo([Security.Cryptography.X509Certificates.X509NameType]::SimpleName, $false))"
    Write-Host "SHA-256 dos atributos da assinatura: $($payload.hash)"
    if ((Read-Host 'Confirme apenas se voce gerou esta solicitacao no PDFGrid. Digite ASSINAR') -cne 'ASSINAR') { return }

    $key = Open-HardwareKey $certificate
    try {
        $signature = $key.SignHash($digest, [Security.Cryptography.HashAlgorithmName]::SHA256,
            [Security.Cryptography.RSASignaturePadding]::Pkcs1)
        Save-ExchangeFile @{ kind = 'pdfgrid-a3-response'; hash = $payload.hash; signature = [Convert]::ToBase64String($signature) } $OutputPath
    } finally {
        $key.Dispose()
    }
} finally {
    $store.Dispose()
}
