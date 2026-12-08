# Progresso da migração para Astro

Branch: `astro` · Versão antiga (HTML) continua intacta no `main`.
Última atualização: 08/12/2026.

## Feito
- [x] Auditoria da versão atual (código, histórico, Figma) — resumo abaixo.
- [x] Plano aprovado pela Comunicação.
- [x] Base do projeto Astro: identidade visual, layout, cabeçalho (menu, submenu, seletor de idioma funcional), rodapé, botões com as cores de hover do Figma, foco visível, "pular para o conteúdo", noindex controlado em um só lugar.
- [x] Conteúdo PT separado do código (`src/content/pt/*.yaml`) para as 6 páginas + comum.
- [x] Páginas PT montadas: Home, Portal Impulso, Saúde Mental, Sobre nós, Apoie, Transparência, 404.
- [x] Textos em inglês de todas as páginas, tirados dos quadros em inglês do Figma (`src/content/en/*.yaml`). O que não existe em inglês no Figma (títulos de aba, descrições de imagem, avisos) está marcado no arquivo como `# TRADUÇÃO PROVISÓRIA`.
- [x] Sobre nós (PT e EN) comparada com o Figma: linha do tempo e prêmios nas posições exatas; anos em ordem no celular (linha do tempo vertical); time em 2 colunas e cartões mais baixos no celular.
- [x] Conferência automática dos textos: se uma vírgula "quebrar" um texto no arquivo, o site não é gerado e aparece um aviso (antes o texto era cortado em silêncio — aconteceu em 2025 e 2026 da linha do tempo, já corrigido).
- [x] robots.txt (com link do sitemap) e sitemap com as duas línguas.
- [x] Vídeos atuais convertidos para MP4 + WebM (de ~20 MB para ~2,3 MB) — PROVISÓRIOS até chegarem os vídeos certos do Drive.

## Em andamento
- [ ] Exportação das imagens do Figma em 2x / SVG (substitui as imagens antigas em 1x).
- [ ] Comparação com o Figma (1728 e 375px, PT e EN) de Home, Portal Impulso, Saúde Mental, Apoie e Transparência — em paralelo.
- [ ] Revisão adversarial de cada página.

## Falta
- [ ] Vídeos certos (link do Drive que a Comunicação vai enviar).
- [ ] Páginas EN conferidas.
- [ ] Imagens de compartilhamento (Open Graph), favicon, verificação Lighthouse, links, teclado.
- [ ] README em linguagem simples.
- [ ] Remover a pasta temporária `src/assets/_provisorio` (imagens antigas usadas só enquanto as novas não chegam).

## Decisões tomadas
| Data | Decisão | Por quê |
|---|---|---|
| 08/12 | Pix (código e QR) fica para depois | Pedido da Comunicação |
| 08/12 | Transparência: versão 1; Relatórios inteira no tom do fundo da animação (azul), texto azul-escuro | Decisão da Comunicação. Obs.: azul-escuro sobre azul médio tem contraste 3,7 (o mínimo do padrão é 4,5) — escolha consciente |
| 08/12 | Transparência: etiqueta "Quem já apoiou" no azul médio do Figma | Decisão da Comunicação (contraste abaixo do padrão, escolha consciente) |
| 08/12 | Valores (Sobre nós): fundo clareia para azul-claro/laranja-claro da identidade ao mostrar o texto; texto no azul-escuro do Figma | Decisão da Comunicação (intenção da agência no protótipo) |
| 08/12 | Botões laranja e azul médio: texto no azul-escuro do Figma, sem mudança | Decisão da Comunicação (contraste 4,1 e 3,7, abaixo do mínimo 4,5 — escolha consciente) |
| 08/12 | Botão Pix: hover azul-escuro (não branco) | Decisão da Comunicação; no Figma sumiria sobre o cartão branco |
| 08/12 | Sobre nós / Valores: versão 1 (texto no hover) | Decisão da Comunicação |
| 08/12 | Animações: usar vídeos enviados pela Comunicação (Drive) | Decisão da Comunicação |
| 08/12 | "Não indexar" ligado por uma opção única (`SITE_INDEXAVEL`) | Decisão da Comunicação; Lighthouse de SEO medido com ela desligada |
| 08/12 | Endereços em inglês iguais aos em português (ex.: `/en/sobre-nos/`) | Simplicidade para manter |
| 08/12 | Botão de pausar nas animações (discreto, canto inferior direito) | Acessibilidade (WCAG 2.2.2); não existe no Figma |
| 08/12 | Animações só começam quando aparecem na tela; com "reduzir movimento", ficam paradas | Performance e acessibilidade |
| 08/12 | Acordeão de relatórios: só um aberto por vez | Como no Figma |
| 08/12 | Setas do carrossel ficam claras/desativadas nas pontas | Como no Figma |
| 08/12 | Linha tracejada ligando os casos de sucesso do Portal incluída | Existe no Figma, faltava no site |
| 08/12 | Página 404 com texto simples (não existe no Figma) | Exigência do projeto; texto a aprovar |

## Dúvidas em aberto (para a Comunicação)
1. "Larissa Britto" (Home) ou "Larissa Brito" (Saúde Mental)? O Figma tem a mesma diferença.
2. "+420 municípios" (Home, Sobre nós) ou "+430" (Apoie)? E "Mais de 410" em 2025 (linha do tempo).
3. A faixa do topo fala do Relatório 2025, mas a seção de relatórios destaca o de 2026.
4. No rodapé em inglês, "Portal Impulso" e "Saúde Mental" ficam em português (nomes dos produtos)?
5. Texto da página 404 (não existe no Figma).
7. Traduções provisórias (não estão no Figma) para aprovar: títulos de aba e descrições do Google de cada página, descrições de imagens (para leitores de tela), avisos de "pendente", textos da 404. Estão marcados com `# TRADUÇÃO PROVISÓRIA` nos arquivos de `src/content/en/`.
8. No Figma em inglês, alguns textos dizem coisas um pouco diferentes do português (ex.: "care that leaves no one behind" × "cuidado que ninguém esquece"). Mantivemos o inglês do Figma.
9. No Figma em inglês, "Saúde Mental" fica em português no menu, no rodapé e na linha do tempo ("Saúde Mental by ImpulsoGov"). Mantivemos.
10. "Cinira Marconde" (sem "s") está assim no Figma nas duas línguas — confirmar a grafia.
6. Para onde levam os botões pendentes: "Seja um município parceiro", "Entre em contato" (Portal), "Seja um apoiador" e "Seja nosso parceiro" (Apoie), "Veja as vagas abertas" (Sobre nós)?

## Auditoria da versão anterior (resumo)
- 6 páginas em PT, `en/` vazia; 3 commits (base, ajustes de layout, tamanhos centralizados).
- Todas as imagens em 1x e sem transparência; logos/ícones em PNG; imagens com texto e botão de play "assados"; fundo de prêmios com logos cortados.
- Cores de hover dos botões diferentes do Figma (2 sumiam no hover).
- Celular: números do Portal cortados, Transparência vazando para o lado, linha do tempo desalinhada.
- Sem favicon, Open Graph, hreflang EN, sitemap, robots, 404; seletor de idioma não funcionava; vídeos sem pausa e sem poster.

## Revisões adversariais
(registro das rodadas: o que foi encontrado e corrigido)
