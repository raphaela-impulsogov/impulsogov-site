# Progresso da migração para Astro

Branch: `astro` · Versão antiga (HTML) continua intacta no `main`.
Última atualização: 08/12/2026.

## Feito
- [x] Auditoria da versão atual (código, histórico, Figma) — resumo abaixo.
- [x] Plano aprovado pela Comunicação.
- [x] Base do projeto Astro: identidade visual, layout, cabeçalho (menu, submenu, seletor de idioma funcional), rodapé, botões com as cores de hover do Figma, foco visível, "pular para o conteúdo", noindex controlado em um só lugar.
- [x] Conteúdo PT separado do código (`src/content/pt/*.yaml`) para as 6 páginas + comum.
- [x] Páginas PT montadas: Home, Portal Impulso, Saúde Mental, Sobre nós, Apoie, Transparência, 404.
- [x] Vídeos atuais convertidos para MP4 + WebM (de ~20 MB para ~2,3 MB) — PROVISÓRIOS até chegarem os vídeos certos do Drive.

## Em andamento
- [ ] Exportação das imagens do Figma em 2x / SVG (substitui as imagens antigas em 1x).
- [ ] Textos em inglês a partir do Figma (`src/content/en/*.yaml`).
- [ ] Comparação página a página com o Figma (1728/1440 e 375px) + revisão adversarial.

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
| 08/12 | Transparência: versão 1 com fundo mais claro (texto escuro) na seção Relatórios | Decisão da Comunicação; texto branco no azul não passava no contraste |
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
6. Para onde levam os botões pendentes: "Seja um município parceiro", "Entre em contato" (Portal), "Seja um apoiador" e "Seja nosso parceiro" (Apoie), "Veja as vagas abertas" (Sobre nós)?

## Auditoria da versão anterior (resumo)
- 6 páginas em PT, `en/` vazia; 3 commits (base, ajustes de layout, tamanhos centralizados).
- Todas as imagens em 1x e sem transparência; logos/ícones em PNG; imagens com texto e botão de play "assados"; fundo de prêmios com logos cortados.
- Cores de hover dos botões diferentes do Figma (2 sumiam no hover).
- Celular: números do Portal cortados, Transparência vazando para o lado, linha do tempo desalinhada.
- Sem favicon, Open Graph, hreflang EN, sitemap, robots, 404; seletor de idioma não funcionava; vídeos sem pausa e sem poster.

## Revisões adversariais
(registro das rodadas: o que foi encontrado e corrigido)
