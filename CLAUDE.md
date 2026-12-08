# Site institucional da ImpulsoGov — regras para o Claude

Quem mantém o conteúdo deste site é o time de Comunicação, sem perfil técnico. Explique tudo em linguagem simples e sem jargão, e diga sempre quais páginas (e idiomas) foram alterados. O andamento do trabalho e as dúvidas em aberto ficam em `PROGRESSO.md` — leia antes de começar e atualize ao terminar.

## Regras de conteúdo (valem sempre)
1. **Textos:** use exatamente o texto enviado pelo time. Não corrija, não reescreva e não complete nada sem pedido explícito.
2. **Nada inventado:** se faltar foto, link, data ou valor, deixe o campo vazio no arquivo de conteúdo — o site mostra a marcação amarela de pendência — e avise.
3. **Identidade visual:** cores, fontes e tamanhos ficam só em `src/styles/identidade.css`. Componentes e páginas usam apenas `var(--...)`. Nunca escreva uma cor ou fonte direto num componente.
4. **Idiomas:** português na raiz (`/`), inglês em `/en/`. Cada idioma tem seus próprios arquivos de conteúdo (`src/content/pt/` e `src/content/en/`) e pode ter imagens e animações próprias. Ao mudar um idioma, pergunte se o outro também deve mudar.
5. **Menu, rodapé e bloco "Faça parte do impulso"** são iguais em todas as páginas e ficam em `src/content/<idioma>/comum.yaml`.
6. **Celular:** toda mudança precisa funcionar no computador (1728px e 1440px) e no celular (375px).
7. **Google:** o site fica com "não indexar" até a Comunicação autorizar o lançamento (`SITE_INDEXAVEL` em `src/config.ts`, ou variável de ambiente `SITE_INDEXAVEL=true` na Vercel).
8. **Pix:** o código Pix e o QR code só mudam com pedido explícito, conferido com a diretoria. QR code: `python3 ferramentas/gerar_qr_pix.py "CODIGO"` gera `src/assets/imagens/comum/pix-qr.svg`; o código vai em `apoie.yaml` (`doacao.pix.codigo`).
9. **Referência de layout:** Figma da Bolden (arquivo `j1Yi9S8U2OnLIbMYVLNXg0`), páginas "Site - Versão PT" (364:1856) e "Site - Versão ENG" (494:947). Prioridade em caso de conflito: ajustes intencionais da Comunicação (lista abaixo) > Figma > bom senso.
10. **Antes de publicar,** mostre o que mudou e espere a aprovação. Não configurar Vercel, domínio ou DNS: o time de tecnologia publica.

## Stack
- Astro 7 (site estático, sem servidor), TypeScript, CSS do próprio Astro (bloco `<style>` em cada componente) + variáveis CSS. Sem React/Vue nem bibliotecas de UI.
- Imagens com `astro:assets` (AVIF/WebP, vários tamanhos, 2x para retina) pelo componente `src/components/comum/Foto.astro`.
- Animações: vídeos MP4 (H.264) + WebM em `public/animacoes/<idioma>/`, com poster, sem som, em repetição, pausáveis, parados para quem pede "reduzir movimento" (`src/components/comum/Animacao.astro`). Nenhuma GIF.
- Internacionalização nativa do Astro (`astro.config.mjs`): `pt` padrão sem prefixo, `en` em `/en/`.

## Onde fica cada coisa
| O quê | Onde |
|---|---|
| Textos e imagens de cada página | `src/content/pt/<pagina>.yaml` e `src/content/en/<pagina>.yaml` |
| Menu, rodapé, faixa do topo, "Faça parte do impulso", página 404 | `src/content/<idioma>/comum.yaml` |
| Formato esperado dos arquivos de conteúdo | `src/content.config.ts` |
| Imagens | `src/assets/imagens/comum/` (iguais nos dois idiomas), `src/assets/imagens/pt/`, `src/assets/imagens/en/` |
| Vídeos das animações | `public/animacoes/pt/` e `public/animacoes/en/` (sem versão EN, usa a PT) |
| Cores, fontes, tamanhos | `src/styles/identidade.css` |
| Desenho de cada página | `src/components/paginas/<Pagina>.astro` |
| Peças reutilizáveis | `src/components/comum/` (Botao, Foto, Animacao, Cabecalho, Rodape, CtaFinal) |
| Endereços das páginas | `src/lib/idiomas.ts` (`PAGINAS`) |
| Fonte Inter 3.19 | `public/fontes/` |

## Como rodar
```
npm install
npm run dev      # abre em http://localhost:4321
npm run build    # gera o site final em dist/ (verifica os arquivos de conteúdo)
npm run preview  # mostra o site final
```

## Ajustes intencionais da Comunicação (manter)
1. Fonte Inter 3.19 (mesma do Figma, para as quebras de linha baterem).
2. Tamanhos de letra exatos do Figma no desktop, centralizados em `identidade.css`.
3. Títulos respeitam as quebras de linha do Figma.
4. Etiquetas (textos em caixa alta) sem espaçamento extra entre letras.
5. "Soluções" alinhado com os outros itens do menu (menu principal a 616px da esquerda).
6. Animações de Portal / Identifique / Mensagem da Home nas posições exatas do Figma.
7. Larguras de títulos ajustadas (Home, Desafio, casos do Portal, Gestão, Saúde Mental, Relatórios).
8. Quebra de linha depois de "doação" no título da doação (Apoie).
9. Seletor de idioma com a mesma tipografia do menu.
10. Cards de números da Home com espaçamento interno menor à direita (25px).
11. Escala proporcional da página entre 1200 e 1728px (script "escala" em `src/layouts/Base.astro`).
12. Coluna "Apoie" do rodapé escondida; parágrafo oculto da seção 9 da Home fora; botões de ano da linha do tempo fora.
13. Vídeo dos "50%" em Saúde Mental (sequência de fotos).
14. Pendências em amarelo para tudo que falta.
15. Transparência: layout da versão 1 do Figma; seção Relatórios inteira no azul do fundo da animação, com texto azul-escuro; etiqueta "Quem já apoiou" no azul médio do Figma (decisões de 08/12/2026).
16. Sobre nós / Valores: versão 1 (texto aparece ao passar o mouse e o fundo clareia para azul-claro / laranja-claro da identidade; em telas de toque e < 1200px o texto fica sempre visível, já com o fundo claro). Texto sempre no azul-escuro do Figma.
17. Botão "Copiar código Pix" (Apoie): ao passar o mouse fica azul-escuro (no Figma ficaria branco e sumiria sobre o cartão branco).
18. Assinatura "Larissa" (Início) na Inter 17,2px (no Figma, Google Sans Flex 18px); mantém as 2 linhas do Figma.
19. Menu principal nunca menor que 12px na tela (escala entre 1200 e 1440px).
20. Espaçamento do bloco "Faça parte do impulso" varia por página, como no Figma (`data-pagina` no `<html>`).
21. Transparência: botão "Seja um apoiador" sem o ícone de copiar do Figma.
