# Site institucional da ImpulsoGov

Site estático (HTML e CSS), feito a partir do layout da Bolden no Figma. As regras de manutenção estão em `CLAUDE.md`.

## Onde fica cada coisa

| O quê | Onde |
|---|---|
| Páginas em português | `index.html` (Home), `portal-impulso.html`, `saude-mental.html`, `sobre-nos.html`, `apoie.html`, `transparencia.html` |
| Páginas em inglês | `en/` (ainda vazia) |
| Cores, fontes, tamanhos (identidade visual) | `assets/estilo/identidade.css` |
| Organização das seções na tela | `assets/estilo/site.css` |
| Fotos e logos usados nos dois idiomas | `assets/imagens/comum/` |
| Imagens só de um idioma | `assets/imagens/pt/` e `assets/imagens/en/` |
| Animações (vídeos da Bolden) | `assets/animacoes/pt/` e `assets/animacoes/en/` |
| Fonte Inter | `assets/fontes/` |
| Menu do celular, carrossel, botão do Pix | `assets/js/site.js` |
| Gerar o QR code do Pix | `ferramentas/gerar_qr_pix.py` |

## Pendências em amarelo
Tudo o que falta (links, valores, vídeos, QR code do Pix) aparece com fundo amarelo no site. Para listar, procure por `pendente` nos arquivos `.html`.

## Publicação
O site é publicado pelo GitHub Pages a partir da branch `main`. Toda alteração enviada para a `main` aparece no site em cerca de 1 minuto.
