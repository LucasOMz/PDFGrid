import forge from 'node-forge';
import { credentialCertificates } from './csc-remote-signer';

const maxFileSize = 128 * 1024;

async function readExchangeFile(file: File): Promise<Record<string, unknown>> {
  if (file.size > maxFileSize) throw new Error('Invalid A3 exchange file');
  const data: unknown = JSON.parse(await file.text());
  if (!data || typeof data !== 'object' || Array.isArray(data)) {
    throw new Error('Invalid A3 exchange file');
  }
  return data as Record<string, unknown>;
}

export async function readA3Certificate(file: File) {
  const data = await readExchangeFile(file);
  const chain: unknown = data.certificates;
  if (data.kind !== 'pdfgrid-a3-certificate' || !Array.isArray(chain) || chain.length > 10 ||
    !chain.every(cert => typeof cert === 'string' && /^[A-Za-z0-9+/]+=*$/.test(cert))) {
    throw new Error('Invalid A3 certificate file');
  }
  const certificates = credentialCertificates({ certificates: chain });
  const fingerprint = forge.md.sha256.create().update(forge.util.decode64(chain[0])).digest().toHex();
  return { certificates, fingerprint };
}

export async function readA3Response(file: File, expectedHash: string): Promise<Uint8Array> {
  const { kind, hash, signature } = await readExchangeFile(file);
  if (kind !== 'pdfgrid-a3-response' || hash !== expectedHash || typeof signature !== 'string' ||
    !/^[A-Za-z0-9+/]+=*$/.test(signature) || signature.length > 2048) {
    throw new Error('Invalid A3 response file');
  }
  return Uint8Array.from(atob(signature), byte => byte.charCodeAt(0));
}
