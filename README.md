# PDFGrid

<img src="public/images/logo.png" alt="Ícone do PDFGrid" width="72" height="72" />

Edite, assine, junte, divida, compacte e converta PDFs pelo navegador. O PDFGrid é distribuído em Docker e processa os documentos no seu dispositivo.

[Versão 0.1.0](https://github.com/LucasOMz/PDFGrid/releases/tag/v0.1.0) · [Executar com Docker](#executar-com-docker) · [Portainer](#portainer) · [Fluxo de trabalho](#fluxo-de-trabalho)

![Página inicial do PDFGrid em português, com o botão Abrir PDF e as ferramentas de acesso rápido](.github/images/inicio.png)

## Executar com Docker

Use a imagem publicada no GitHub Container Registry. A versão `0.1.0` está disponível para `linux/amd64` e `linux/arm64`.

Salve o conteúdo abaixo em um arquivo `compose.yaml` e execute `docker compose up -d` na mesma pasta.

```yaml
services:
  pdfgrid:
    image: ghcr.io/lucasomz/pdfgrid:0.1.0
    ports:
      - "8181:8080"
    restart: unless-stopped
```

Abra [http://localhost:8181](http://localhost:8181) ou use o IP do servidor na sua rede com a porta `8181`. O número à esquerda no mapeamento é a porta do servidor. A porta `8080` é usada pelo Nginx dentro do contêiner.

### Portainer

- Para usar a imagem pronta, crie uma stack no **Web editor** e cole o Compose acima.
- Para compilar a partir do código, use **Git Repository** com a URL `https://github.com/LucasOMz/PDFGrid.git`, a branch `main` e o arquivo `docker-compose.yml`. Ao atualizar essa stack, deixe **Re-pull image** desativado.
- Para acessar pela rede local em uma stack compilada do Git, use `PDFGRID_BIND=0.0.0.0` e `PDFGRID_PORT=8181`, que são os valores padrão.

### Compilar a partir do código

```bash
git clone https://github.com/LucasOMz/PDFGrid.git
cd PDFGrid
docker compose up -d --build
```

| Variável | Uso no Compose do repositório |
| --- | --- |
| `PDFGRID_PORT` | Porta publicada no servidor. O padrão é `8181`. |
| `PDFGRID_BIND` | Endereço de publicação. Use `127.0.0.1` para acesso local ou por proxy no mesmo servidor. |
| `PDFGRID_SITE_URL` | URL pública usada nos metadados. |
| `BASE_PATH` | Subcaminho da aplicação, como `/pdfgrid`. |
| `PDFGRID_BUILD_WORKERS` | Quantidade de processos usados durante a geração das páginas. |
| `PDFGRID_RELEASE_REPOSITORY` | Repositório consultado para verificar atualizações. |
| `PDFGRID_CONTACT_EMAIL` e `PDFGRID_SOCIAL_URL` | Contatos opcionais exibidos pelo site. |

Alterações de URL pública, subcaminho ou integrações exigem reconstruir a imagem. Para consultar o estado e os logs, use `docker compose ps` e `docker compose logs -f pdfgrid`.

## Ferramentas

Clique em **Abrir PDF** na página inicial para carregar um arquivo diretamente no editor. Na página **Ferramentas** (`/pt/tools/`), pesquise pelo nome ou filtre por categoria.

| Categoria | Exemplos |
| --- | --- |
| Editar e assinar | Editar texto e anotações, assinar, preencher formulários, adicionar marcas d’água e editar marcadores. |
| Organizar | Juntar e dividir PDFs, extrair e reordenar páginas, editar metadados e reunir documentos em ZIP. |
| Converter | Criar PDFs a partir de imagens ou arquivos do Office e converter páginas para imagens ou outros formatos. |
| Otimizar e proteger | Compactar, aplicar OCR, reparar documentos, adicionar senha e ocultar informações sensíveis. |

<details>
<summary>Detalhes de edição e organização de PDFs</summary>

- **Rotação.** Giros em múltiplos de 90° preservam formulários editáveis, marcadores, links internos, rótulos de página, anexos e metadados. Um giro em ângulo livre pode alterar esses elementos ao recriar o conteúdo da página.
- **Marcadores.** Renomear ou reorganizar marcadores preserva seus destinos e modos de visualização. Ao trocar a página de destino, o marcador aponta para o início da nova página. Use **Shift** para selecionar um intervalo ou **Ctrl**/**Cmd** para selecionar marcadores individuais antes de arrastá-los.
- **Metadados.** A edição preserva os campos que ficaram fora da alteração. Desative a atualização automática para manter a data de modificação.
- **PDFs para ZIP.** Arquivos com o mesmo nome são incluídos com sufixos numéricos, como `relatorio (2).pdf`. O conteúdo dos PDFs permanece intacto.
- **Editar PDF.** Mantenha **Shift** pressionado ao redimensionar uma imagem ou objeto para preservar as proporções.
- **Leitor de PDF.** Use **Ferramentas → Ordem das páginas da direita para a esquerda** para alterar a disposição dos pares de páginas nos modos compatíveis.

</details>

### Assinatura com certificado A3 físico

A ferramenta **Assinatura digital** (`/pt/tools/digital-sign-pdf/`) usa o cartão com leitor ou o token USB conectado ao computador Windows do usuário. O PDFGrid continua executando no Docker. O dispositivo precisa de um driver que disponibilize o certificado RSA no repositório pessoal do Windows.

1. Abra o PDF, escolha **Certificado A3 físico** e baixe o auxiliar para Windows. No Windows PowerShell, abra a pasta onde o arquivo foi salvo e execute:

   ```powershell
   .\pdfgrid-a3.ps1 -Mode Certificate
   ```

2. Escolha o certificado do cartão ou token. Importe `pdfgrid-a3-certificado.json` no PDFGrid, clique em **Assinar PDF** e baixe a solicitação na mesma pasta.
3. Execute o comando abaixo. Confira o nome do documento, confirme no auxiliar e informe o PIN se o driver solicitar.

   ```powershell
   .\pdfgrid-a3.ps1 -Mode Sign -Request .\pdfgrid-a3-solicitacao.json
   ```

4. Importe `pdfgrid-a3-resposta.json` na mesma página para concluir e baixar o PDF assinado. Em uma nova assinatura, use os arquivos da nova solicitação. O parâmetro `-OutputPath` permite salvar a resposta com outro nome.

O PDF fica no navegador. O auxiliar recebe a solicitação com o hash, usa a chave no dispositivo e devolve a assinatura. Em estações que bloqueiam scripts baixados pela política `RemoteSigned`, revise o arquivo e use a opção **Desbloquear** nas propriedades do arquivo se a política local permitir.

## Fluxo de trabalho

Abra **Fluxo de trabalho** no menu ou acesse `/pt/workflow/`. Adicione e conecte ferramentas para processar arquivos em sequência. Você pode começar por um modelo, carregar arquivos nos nós de entrada, criar ramificações condicionais e salvar ou importar fluxos.

![Fluxo de trabalho em português com quatro nós conectados para arquivar notas fiscais](.github/images/fluxo-de-trabalho.png)

## Desenvolvimento

Para abrir o ambiente de desenvolvimento em Docker, execute `docker compose --profile dev up web-dev` e acesse [http://localhost:3000](http://localhost:3000).

O frontend usa Next.js, React e TypeScript. O processamento de documentos usa PDF.js, pdf-lib e módulos WebAssembly. A imagem de produção serve a exportação estática pelo Nginx.

## Créditos e licença

O [BentoPDF](https://github.com/alam00000/bentopdf) serviu como referência para o processamento local de PDFs. O PDFGrid é distribuído sob a [AGPL-3.0](LICENSE).
