# Site da ImpulsoGov

Site institucional da ImpulsoGov, em português (endereço principal) e inglês (endereços que começam com `/en/`).

Este guia é para quem vai **mexer no conteúdo** (time de Comunicação) e para quem vai **publicar** (time de tecnologia).

---

## Para a Comunicação: como trocar textos e imagens

Você não precisa mexer no código. Os textos de cada página ficam em arquivos simples, um por página e por idioma:

| Página | Português | Inglês |
|---|---|---|
| Menu, rodapé, faixa do topo, página "não encontrada" | `src/content/pt/comum.yaml` | `src/content/en/comum.yaml` |
| Início | `src/content/pt/home.yaml` | `src/content/en/home.yaml` |
| Portal Impulso | `src/content/pt/portal-impulso.yaml` | `src/content/en/portal-impulso.yaml` |
| Saúde Mental | `src/content/pt/saude-mental.yaml` | `src/content/en/saude-mental.yaml` |
| Sobre nós | `src/content/pt/sobre-nos.yaml` | `src/content/en/sobre-nos.yaml` |
| Apoie | `src/content/pt/apoie.yaml` | `src/content/en/apoie.yaml` |
| Transparência | `src/content/pt/transparencia.yaml` | `src/content/en/transparencia.yaml` |

O jeito mais fácil é pedir ao Claude ("troque o título da Home para…"). Se for editar você mesma:

- Mude só o que vem **depois** dos dois-pontos. Não apague os nomes antes dos dois-pontos.
- Se o texto tiver **vírgula, dois-pontos ou aspas**, coloque o texto inteiro entre aspas: `texto: "Lançamento do Portal Impulso, reunindo as soluções digitais."`
  Se esquecer, não tem problema: o site não é gerado e aparece um aviso dizendo qual linha corrigir. Nada quebra no ar.
- Para **quebrar a linha** de um título, use `|-` e escreva cada linha embaixo (veja exemplos nos arquivos).
- **Negrito:** `**palavra**`. **Cor:** `[azul]palavra[/azul]` (também `verde`, `laranja`, `azul-claro`).
- **Links:** endereço completo (`https://…`), outra página do site (`pagina:apoie`) ou uma seção (`#contato`).
  Link vazio aparece em **amarelo** no site, como lembrete de que falta.

### Imagens

- Ficam em `src/assets/imagens/`: `comum/` (iguais nas duas línguas), `pt/` e `en/` (quando a imagem tem texto em uma língua).
- Para trocar, salve a nova imagem com o **mesmo nome** do arquivo antigo, no tamanho **2 vezes maior** do que aparece na tela (para ficar nítida em telas de celular e Mac). O site cria sozinho as versões leves.
- Logos, ícones e formas: de preferência em **SVG** (exportado do Figma).
- Toda imagem tem uma **descrição** no arquivo de textos (`descricao:`), lida por pessoas cegas. Escreva o que a imagem mostra.

### Animações

- Ficam em `public/animacoes/pt/` e `public/animacoes/en/`, em dois formatos (`.mp4` e `.webm`), mais uma imagem de capa.
- Não use GIF. Para trocar uma animação, mande o vídeo ao Claude, que converte nos formatos certos.

### O que não mudar sem conversar

- **Cores, fontes e tamanhos** ficam só em `src/styles/identidade.css`.
- **Pix** (código e QR code): só com pedido conferido pela diretoria. O QR é gerado com `python3 ferramentas/gerar_qr_pix.py "CÓDIGO"`.
- **Aparecer no Google:** desligado até o lançamento (veja abaixo).

---

## Para o time de tecnologia: rodar e publicar

Requisitos: **Node.js 22.23.4 ou mais novo** (versão indicada no arquivo `.nvmrc`).

```bash
npm ci
```

```bash
npm run dev
```
Abre o site em http://localhost:4321 e atualiza sozinho a cada mudança.

```bash
npm run build
```
Confere os textos e o código (`astro check`) e gera o site pronto na pasta `dist/` (site estático: só arquivos, sem servidor).

```bash
npm run preview
```
Mostra a versão gerada em `dist/`, igual à que vai para o ar.

### Publicar na Vercel

- Framework: **Astro** (a Vercel detecta sozinha). Comando de build: `npm run build`. Pasta de saída: `dist`.
- O domínio final fica em `src/config.ts` (`URL_DO_SITE`). Ele é usado no sitemap, nos links de compartilhamento e no aviso de idiomas para o Google.
- **Aparecer no Google:** hoje todas as páginas pedem para **não** aparecer nas buscas. Para liberar no lançamento (só com autorização da Comunicação), crie na Vercel a variável de ambiente `SITE_INDEXAVEL=true`, ou mude o valor em `src/config.ts`.

### Como o projeto está organizado

```
src/content/pt|en/   textos e escolha de imagens de cada página (YAML)
src/content.config.ts   regras que conferem os textos (campos obrigatórios)
src/assets/imagens/  imagens (o Astro gera AVIF/WebP em vários tamanhos)
public/animacoes/    vídeos MP4 + WebM
public/fontes/       fonte Inter (hospedada no próprio site)
src/styles/          identidade.css (cores, fontes, tamanhos) e global.css
src/components/      peças reutilizáveis (cabeçalho, rodapé, botões…) e uma por página
src/layouts/Base.astro  cabeçalho HTML: título, descrição, idiomas, compartilhamento
src/pages/           endereços do site (português na raiz, inglês em en/)
ferramentas/         scripts de apoio (QR code do Pix)
```

- Sem frameworks de interface: só Astro, TypeScript e CSS. O JavaScript é mínimo (menu, carrossel, acordeão, copiar Pix, pausar animações).
- O layout do computador foi desenhado em 1728px e é escalado proporcionalmente entre 1200 e 1727px (script no `Base.astro`). Abaixo de 1200px, o layout é o de tablet/celular.

Regras para quem edita com o Claude: `CLAUDE.md`. Situação atual e pendências: `PROGRESSO.md`.
