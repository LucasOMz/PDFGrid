# PDFGrid

<div align="center">
  <img src="public/images/logo.png" alt="Logo do PDFGrid" width="120" height="120" />
  <h1>Ferramentas profissionais para PDF</h1>
  <p>
    <strong>Grátis, com privacidade e direto no navegador</strong>
  </p>
  <p>
    Junte, divida, compacte, converta e edite arquivos PDF sem enviá-los a um servidor.
  </p>
</div>

<div align="center">

![Next.js](https://img.shields.io/badge/Next.js-15-black?style=flat-square&logo=next.js)
![React](https://img.shields.io/badge/React-19-blue?style=flat-square&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38bdf8?style=flat-square&logo=tailwindcss)

</div>

## 📖 Sobre

O **PDFGrid** reúne ferramentas para trabalhar com arquivos PDF com privacidade e bom desempenho. As ferramentas processam os documentos localmente no navegador com WebAssembly, em uma interface que funciona como um aplicativo.

## ✨ Principais recursos

- **🔒 Privacidade.** Os documentos são processados no seu dispositivo.
- **🚀 Desempenho.** O PDFGrid usa Next.js e WebAssembly para oferecer desempenho próximo ao de um aplicativo nativo.
- **🛠️ Ferramentas para PDF.** Mais de 80 opções para edição, conversão, organização e outras tarefas.
- **🎨 Interface responsiva.** Interface acessível, feita com Tailwind CSS.
- **🌐 Vários idiomas.** Inclui português, inglês, espanhol, francês, alemão, japonês, coreano e chinês.

### Girar PDFs

Rotações em múltiplos de 90° preservam campos de formulário editáveis, marcadores, links internos, rótulos personalizados de página, anexos e metadados de título e autor. Isso vale para o documento inteiro ou para páginas selecionadas, inclusive páginas que já têm rotação. A rotação em outros ângulos recria o conteúdo da página por incorporação e pode alterar esses elementos.

### Editar destinos de marcadores

Renomear ou reorganizar marcadores existentes que apontam para páginas do próprio documento preserva a posição, o zoom e o modo de ajuste, inclusive para destinos nomeados. Ao trocar a página de destino de um marcador, a visualização passa para o início da nova página. Marcadores novos também apontam para o início da página por padrão.

### Editar metadados

A edição preserva os campos que ficaram fora da alteração. Desativar a atualização automática da data de modificação mantém a data existente. Datas e informações do programa produtor fornecidas explicitamente têm prioridade.

### Reunir PDFs em um ZIP

A ferramenta PDFs para ZIP inclui todos os documentos selecionados, inclusive arquivos com o mesmo nome vindos de pastas diferentes. Nomes duplicados recebem um sufixo numérico antes da extensão, como `report.pdf` e `report (2).pdf`. Se já houver um arquivo chamado `report (2).pdf`, esse nome é reservado para ele. O conteúdo dos PDFs permanece intacto.

## 🔄 Editor de fluxos de trabalho (beta)

> ⚠️ O editor está em desenvolvimento e pode apresentar falhas ou funcionalidades incompletas.

O **editor visual de fluxos de trabalho** permite encadear operações em PDF para automatizar tarefas.

<div align="center">
  <img src="public/images/workflow-editor-screenshot.png" alt="Captura de tela do editor de fluxos de trabalho" width="800" />
  <p><em>Editor visual de fluxos de trabalho com recursos de arrastar e soltar</em></p>
</div>

### Recursos do editor

- **🔗 Editor visual de nós.** Arraste ferramentas para a área de trabalho e conecte-as na ordem de execução.
- **📋 Mais de 23 modelos prontos.** Use fluxos como Juntar e compactar, Proteger PDF e Preparar documentos.
- **💾 Fluxos reutilizáveis.** Salve suas configurações para usar novamente.
- **🎯 Validação em tempo real.** Confira automaticamente a compatibilidade dos formatos entre ferramentas conectadas.
- **📁 Processamento em lote.** Processe vários arquivos com o mesmo fluxo.
- **↔️ Painéis recolhíveis.** Recolha as barras de ferramentas e da biblioteca para ampliar a área de trabalho.

### Modelos disponíveis

| Categoria | Modelos |
|----------|---------|
| **Comuns** | Juntar e compactar, Preparar documentos, Dividir e inserir marca d’água, Aplicar marca d’água em lote, Montar relatórios, Processar faturas |
| **Conversão** | Imagens para PDF, PDF para imagens, Office para PDF, E-book para PDF, Criar álbum de fotos |
| **Otimização** | Otimizar para a web, Otimização completa, Converter em escala de cinza e compactar, Preparar para arquivamento |
| **Segurança** | Criar PDF protegido, Documento confidencial, Desbloquear e editar |

### Como acessar

Abra `/workflow` ou selecione o editor de fluxos no menu de navegação.

## 🧰 Catálogo de ferramentas (mais de 90)

### 📁 Organizar e gerenciar (27 ferramentas)

| Ferramenta | Descrição |
|------------|-----------|
| **Editor multifuncional de PDF** | Junte, divida, organize, exclua, gire e extraia páginas em um só editor |
| **Juntar PDFs** | Combine vários PDFs em um documento |
| **Dividir PDF** | Separe páginas específicas ou divida o arquivo por intervalos |
| **Extrair páginas** | Salve páginas selecionadas em um novo arquivo |
| **Organizar PDF** | Reordene, duplique e exclua páginas arrastando e soltando |
| **Excluir páginas** | Remova páginas indesejadas de um PDF |
| **Girar PDF** | Gire páginas em 90°, 180° ou 270° |
| **Girar em ângulo personalizado** | Ajuste a rotação em qualquer ângulo para endireitar digitalizações |
| **Inverter ordem das páginas** | Inverta a ordem das páginas do PDF |
| **Adicionar página em branco** | Insira páginas em branco em qualquer posição |
| **Dividir páginas** | Divida cada página na horizontal ou na vertical |
| **Várias páginas por folha (N-up)** | Combine várias páginas em uma folha, como 2 ou 4 por folha |
| **Combinar em uma única página** | Una todas as páginas em uma página contínua |
| **Mesclagem alternada** | Intercale páginas de vários PDFs |
| **Reconhecer texto (OCR)** | Torne PDFs digitalizados pesquisáveis com reconhecimento de texto |
| **Adicionar anexos** | Incorpore arquivos a documentos PDF |
| **Extrair anexos** | Baixe os arquivos incorporados em um PDF |
| **Editar anexos** | Veja, renomeie ou remova arquivos incorporados |
| **Ver metadados** | Consulte propriedades, autor, datas e palavras-chave |
| **Editar metadados** | Altere o título, o autor, o assunto e as palavras-chave |
| **PDFs para ZIP** | Reúna vários PDFs em um arquivo ZIP |
| **Comparar PDFs** | Compare dois PDFs lado a lado com as diferenças destacadas |
| **Imprimir PDF como pôster** | Divida páginas grandes em várias folhas para impressão |
| **Combinar em grade** | Disponha vários PDFs em uma grade com espaçamento personalizado |
| **Criar livreto em PDF** | Organize páginas para impressão em livreto com grampeamento central |
| **Leitor de PDF** | Abra e leia documentos PDF |

### ✏️ Editar e anotar (19 ferramentas)

| Ferramenta | Descrição |
|------------|-----------|
| **Editar PDF** | Adicione texto, imagens, anotações, realces e formas |
| **Assinar PDF** | Desenhe, digite, importe ou digitalize uma foto da sua assinatura manuscrita |
| **Recortar PDF** | Corte margens e remova áreas indesejadas |
| **Editar marcadores** | Adicione, edite e gerencie marcadores de navegação |
| **Criar sumário** | Gere um sumário clicável a partir dos marcadores |
| **Numerar páginas** | Adicione numeração de páginas personalizável |
| **Adicionar marca d’água** | Aplique marcas d’água de texto ou imagem |
| **Cabeçalho e rodapé** | Adicione cabeçalhos e rodapés com números de página e datas |
| **Inverter cores** | Crie uma versão do documento em modo escuro |
| **Alterar cor de fundo** | Adicione ou altere a cor de fundo das páginas |
| **Alterar cor do texto** | Mude a cor de todo o texto |
| **Adicionar carimbos** | Aplique carimbos personalizados ou prontos, como Aprovado e Rejeitado |
| **Remover anotações** | Remova comentários, realces e marcações |
| **Preencher formulário** | Preencha formulários PDF interativos |
| **Criar formulário** | Adicione campos de texto, caixas de seleção e listas suspensas |
| **Remover páginas em branco** | Detecte e remova automaticamente páginas vazias |
| **Endireitar PDF** | Corrija automaticamente a inclinação de páginas digitalizadas |
| **Gerenciar camadas (OCG)** | Gerencie os grupos de conteúdo opcional do PDF |

### 📤 Converter para PDF (22 ferramentas)

| Ferramenta | Descrição |
|------------|-----------|
| **Imagem para PDF** | Converta imagens para PDF |
| **JPG para PDF** | Converta imagens JPEG para PDF |
| **PNG para PDF** | Converta imagens PNG com suporte a transparência |
| **WebP para PDF** | Converta imagens WebP para PDF |
| **SVG para PDF** | Converta gráficos vetoriais para PDF |
| **BMP para PDF** | Converta imagens bitmap para PDF |
| **HEIC para PDF** | Converta fotos de iPhone e iPad para PDF |
| **TIFF para PDF** | Converta arquivos TIFF de várias páginas para PDF |
| **TXT para PDF** | Converta arquivos de texto simples para PDF |
| **JSON para PDF** | Converta dados JSON com realce de sintaxe |
| **PSD para PDF** | Converta arquivos do Photoshop para PDF |
| **Word para PDF** | Converta documentos do Microsoft Word para PDF |
| **Excel para PDF** | Converta planilhas do Excel para PDF |
| **PowerPoint para PDF** | Converta apresentações do PowerPoint para PDF |
| **XPS para PDF** | Converta documentos XPS para PDF |
| **RTF para PDF** | Converta arquivos de texto formatado (RTF) para PDF |
| **EPUB para PDF** | Converta livros digitais em EPUB para PDF |
| **MOBI para PDF** | Converta livros digitais em MOBI para PDF |
| **Markdown para PDF** | Converta arquivos Markdown para PDF com formatação |
| **E-mail para PDF** | Converta arquivos de e-mail (EML e MSG) para PDF |
| **CBZ para PDF** | Converta arquivos de histórias em quadrinhos para PDF |
| **DjVu para PDF** | Converta documentos DjVu para PDF |

### 📥 Converter de PDF (13 ferramentas)

| Ferramenta | Descrição |
|------------|-----------|
| **PDF para JPG** | Exporte páginas como imagens JPEG |
| **PDF para PNG** | Exporte páginas como PNG com transparência |
| **PDF para WebP** | Converta páginas para imagens WebP |
| **PDF para BMP** | Exporte páginas como imagens bitmap |
| **PDF para TIFF** | Converta páginas para TIFF de alta qualidade |
| **PDF em escala de cinza** | Converta PDFs coloridos em tons de cinza |
| **PDF para JSON** | Extraia texto e metadados em JSON |
| **PDF para DOCX** | Converta o PDF em um documento editável do Word |
| **PDF para PowerPoint** | Converta o PDF em slides editáveis |
| **PDF para Excel** | Extraia tabelas em formato de planilha |
| **Extrair imagens** | Extraia todas as imagens incorporadas ao PDF |
| **PDF para PDF/A** | Gere uma versão no formato de arquivamento PDF/A |
| **Extrair tabelas** | Extraia tabelas do PDF como dados estruturados |

### ⚡ Otimizar e reparar (8 ferramentas)

| Ferramenta | Descrição |
|------------|-----------|
| **Compactar PDF** | Reduza o tamanho do arquivo preservando a qualidade |
| **Padronizar tamanho das páginas** | Uniformize as dimensões das páginas |
| **Ver dimensões das páginas** | Consulte e analise as medidas das páginas |
| **Linearizar PDF** | Otimize o PDF para abertura mais rápida na web |
| **Reparar PDF** | Corrija arquivos PDF corrompidos ou danificados |
| **Remover restrições** | Retire as restrições de edição ou impressão |
| **Rasterizar PDF** | Converta elementos vetoriais em imagens para melhorar a compatibilidade |
| **Converter texto em contornos** | Converta os caracteres do texto em contornos vetoriais |

### 🔒 Proteger PDF (6 ferramentas)

| Ferramenta | Descrição |
|------------|-----------|
| **Criptografar PDF** | Adicione senha e criptografia ao PDF |
| **Descriptografar PDF** | Remova a senha do PDF |
| **Higienizar PDF** | Remova metadados, scripts e informações ocultas |
| **Achatar PDF** | Incorpore anotações e campos de formulário ao conteúdo da página |
| **Remover metadados** | Remova autor, datas e outros metadados |
| **Alterar permissões** | Defina permissões de impressão, cópia e edição |

## 💻 Tecnologias

- **Framework.** [Next.js 15](https://nextjs.org/) (App Router)
- **Linguagem.** [TypeScript](https://www.typescriptlang.org/)
- **Estilos.** [Tailwind CSS 4](https://tailwindcss.com/)
- **Processamento de PDF.** [PDF.js](https://github.com/mozilla/pdf.js), [pdf-lib](https://github.com/Hopding/pdf-lib) e [PyMuPDF (WASM)](https://pymupdf.readthedocs.io/)
- **Gerenciamento de estado.** [Zustand](https://github.com/pmndrs/zustand)

## Executar com Docker

Com Docker e Docker Compose disponíveis, execute na pasta do projeto.

```bash
docker compose up -d --build
```

Abra [http://localhost:8181](http://localhost:8181). A imagem final contém o site estático e o Nginx. Os motores de PDF e Office são executados no navegador.

```bash
docker compose ps
docker compose logs -f pdfgrid
docker compose down
```

O Compose publica a porta 8181 nas interfaces IPv4 do servidor por padrão. Para acessar pela rede local, abra `http://IP_DO_SERVIDOR:8181`. Use `PDFGRID_BIND=127.0.0.1` para limitar o acesso ao próprio servidor ou a um proxy local. Para publicar com HTTPS, configure um proxy reverso e ajuste a URL pública nas variáveis abaixo.

| Variável | Uso |
| --- | --- |
| PDFGRID_PORT | Porta publicada no host, padrão 8181. |
| PDFGRID_BIND | Endereço de publicação, padrão `0.0.0.0` (todas as interfaces IPv4). |
| PDFGRID_SITE_URL | URL pública usada nos metadados, sem o subcaminho. |
| BASE_PATH | Subcaminho opcional, por exemplo /pdfgrid. |
| PDFGRID_BUILD_WORKERS | Número de processos usados para gerar as páginas, padrão 3. |
| PDFGRID_RELEASE_REPOSITORY | Repositório de releases do PDFGrid, no formato proprietário/repositório. |
| PDFGRID_CONTACT_EMAIL | Endereço de contato opcional. |
| PDFGRID_SOCIAL_URL | Perfil social opcional. |

As variáveis de URL, subcaminho e integrações são aplicadas no build. Reconstrua a imagem após alterá-las.

### Portainer (Docker Standalone)

Crie ou atualize o stack usando **Git Repository**, selecione a branch `main` e informe `docker-compose.yml` como caminho do Compose. Essa opção dá ao Portainer acesso ao `Dockerfile` e ao restante do código para compilar a imagem no servidor.

Ao atualizar um stack que compila do Git, deixe **Re-pull image** desativado. Se o stack já tiver `PDFGRID_BIND=127.0.0.1` nas variáveis de ambiente, troque para `0.0.0.0` para permitir acesso pela rede. Acesse a porta `8181` do servidor.

### Desenvolvimento

Use Node.js 22 e execute npm ci seguido de npm run dev. Também é possível iniciar só o serviço de desenvolvimento pelo Compose.

```bash
docker compose --profile dev up web-dev
```

## 📜 Comandos npm

- `npm run dev` inicia o servidor de desenvolvimento com Turbopack. Antes da inicialização, o script `predev` descompacta os arquivos WebAssembly do LibreOffice.
- `npm run build` compila a aplicação para produção. Fora do Docker, o script `postbuild` também descompacta os arquivos WebAssembly em `out/`.
- `npm run start` inicia o serviço Docker de produção.
- `npm run lint` executa o ESLint.
- `npm run test` executa os testes com Vitest.

## 🚀 Publicação em produção

O PDFGrid usa exportação estática (`output: 'export'`) e pode ser publicado em plataformas de hospedagem estática sem um servidor Node.js. Consulte as instruções completas no [guia de publicação](DEPLOYMENT.md).

### Início rápido

1. Gere os arquivos estáticos na pasta `out`.
   ```bash
   npm run build
   ```

2. Publique na plataforma escolhida.
   - **Vercel** (recomendado) — `vercel --prod`
   - **Netlify** — `netlify deploy --prod --dir=out`
   - **GitHub Pages** — envie as alterações para a branch `main` para acionar o GitHub Actions.
   - **Cloudflare Pages** — `wrangler pages deploy out`
   - **Docker + Nginx** — `docker compose up -d --build`

### Arquivos de configuração por plataforma

| Arquivo | Plataforma |
|---------|------------|
| `vercel.json` | Vercel |
| `netlify.toml` | Netlify |
| `.github/workflows/deploy.yml` | GitHub Pages |
| `public/_headers` | Cloudflare Pages e Netlify |
| `docker-compose.yml` e `nginx.conf` | Docker e hospedagem própria |
| `.htaccess` | Apache |

### Observações

- **Cabeçalhos.** Use as configurações de segurança e cache fornecidas para a plataforma escolhida.
- **Imagens.** A exportação estática usa `images: { unoptimized: true }`.
- **WebAssembly.** A hospedagem deve servir os arquivos com os tipos MIME corretos.
- **Subcaminho.** Defina a variável de ambiente `BASE_PATH` durante a compilação para publicar a aplicação em um subdiretório.

### Verificar a publicação

- Abra páginas em idiomas diferentes, como `/pt` e `/en`.
- Confirme que as páginas das ferramentas carregam.
- Teste uma operação de processamento de PDF com WebAssembly.

## 🤝 Como contribuir

Contribuições são bem-vindas. Siga estes passos para enviar uma proposta de alteração.

1. Faça um fork do projeto.
2. Crie uma branch para a alteração (`git checkout -b feature/AmazingFeature`).
3. Registre as alterações em um commit (`git commit -m 'Add some AmazingFeature'`).
4. Envie a branch ao seu fork (`git push origin feature/AmazingFeature`).
5. Abra um pull request.

## 🤝 Agradecimentos

O trabalho da equipe do BentoPDF com ferramentas de PDF locais e focadas em privacidade serviu de inspiração e referência para o processamento do PDFGrid. O PDFGrid foi adaptado ao Next.js e inclui recursos próprios, como o editor de fluxos de trabalho. [BentoPDF](https://github.com/alam00000/bentopdf)

## 📄 Licença

Este projeto está licenciado sob a AGPL-3.0. Consulte o [arquivo de licença](LICENSE).

---

<div align="center">
  Feito com ❤️ pela equipe do PDFGrid
</div>

### Organizar vários marcadores

No editor de marcadores, clique com **Shift** para selecionar um intervalo visível e com **Ctrl** ou **Cmd** para selecionar ou desmarcar itens individuais. Também é possível usar as caixas de seleção. Arraste qualquer linha selecionada para mover o conjunto na ordem do documento. Solte na parte superior ou inferior de uma linha para inserir antes ou depois dela, ou no meio para inserir como subnível. Mover um marcador pai leva junto os seus filhos uma única vez. Use **Mover selecionados para o nível superior** ou a área de soltura abaixo da árvore para retornar a seleção ao nível superior. Ao salvar, a hierarquia, os destinos de página, as posições de visualização e os estilos são preservados.

Em **Editar PDF**, mantenha **Shift** pressionado ao arrastar uma alça de redimensionamento de imagem ou objeto para manter a proporção original. Solte **Shift** para redimensionar livremente. O canto oposto permanece fixo.

No leitor de PDF, abra **Ferramentas → Ordem das páginas da direita para a esquerda** para colocar a primeira página de cada par à direita. A opção funciona na rolagem vertical, página por página e em linhas, sem espelhar o conteúdo nem alterar o idioma da interface. Na rolagem horizontal, a opção fica indisponível e as páginas seguem a ordem existente. A preferência é salva no dispositivo quando o armazenamento do navegador está disponível.
