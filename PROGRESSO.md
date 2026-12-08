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
- [x] As 6 páginas, PT e EN, comparadas com o Figma (1728 e 375px).
- [x] 216 imagens reexportadas do Figma em 2x / SVG (origem de cada uma em `ferramentas/assets-manifesto.md`); imagens antigas em 1x removidas. Composições separadas em camadas (forma + foto + símbolo), logos sem o cartão "assado".
- [x] Fotos da Lídia (Apoie) e da Ivanir (Portal) refeitas a partir dos originais em alta do Drive; o play da Lídia agora é desenhado pelo site.
- [x] Animações exportadas direto do Figma ("[ Animações & Componentes ]" PT e ENG) em 2x, MP4 + WebM, cada idioma com a sua. Exceção: "50%" de Saúde Mental (sequência de fotos, sem versão nova).
- [x] Favicon (svg, ico, apple-touch-icon) e imagem de compartilhamento (1200×630, só logo e formas da marca).
- [x] README em linguagem simples.
- [x] Conferência de links: 0 links internos quebrados, 0 âncoras quebradas, nenhuma GIF.

- [x] Lighthouse no celular, nas 14 páginas, com `SITE_INDEXAVEL=true` (08/12/2026, refeito depois da 3ª rodada, servidor local simples, sem compressão — na Vercel tende a ser igual ou melhor):

| Página | Velocidade | Acessibilidade | Boas práticas | Google (SEO) |
|---|---|---|---|---|
| / | 99 | 97 | 100 | 100 |
| /portal-impulso/ | 99 | 96 | 100 | 100 |
| /saude-mental/ | 100 | 96 | 100 | 100 |
| /sobre-nos/ | 99 | 96 | 100 | 100 |
| /apoie/ | 99 | 96 | 100 | 100 |
| /transparencia/ | 99 | 96 | 100 | 100 |
| 404 (PT) | 100 | 96 | 100 | 66* |
| /en/ | 99 | 97 | 100 | 100 |
| /en/portal-impulso/ | 99 | 96 | 100 | 100 |
| /en/saude-mental/ | 100 | 96 | 100 | 100 |
| /en/sobre-nos/ | 99 | 96 | 100 | 100 |
| /en/apoie/ | 99 | 96 | 100 | 100 |
| /en/transparencia/ | 99 | 96 | 100 | 100 |
| 404 (EN) | 100 | 96 | 100 | 66* |

  \* A página "não encontrada" pede de propósito para não aparecer no Google (é o correto); o Lighthouse desconta isso.
  Acessibilidade 96–97: os pontos descontados são só cores do Figma abaixo do contraste recomendado, mantidas por decisão da Comunicação (botões laranja/azul médio, "Faça parte do impulso", Relatórios, "Seja um apoiador", destaque verde "Uma mensagem…" da Início, textos dos números do Portal).
  Para chegar a 99 na Início e no Portal: CSS dentro da própria página e imagens paradas dos vídeos carregadas só quando o vídeo se aproxima da tela (versão menor no celular).

## Em andamento
- (nada)

## Falta
- [ ] Fotos originais em alta que não estavam no Drive (o conector do Drive não baixa arquivos acima de 10 MB): Conselho (Paulo, Márcia, Moisés, Luana), card "Para municípios", logos Arapyaú, Vetor Brasil, Vital Strategies, CLP e Insper (de preferência SVG); se possível, capa do vídeo de Saúde Mental e 3ª foto de fundo da doação.
- [ ] Para o time de tecnologia: a página "não encontrada" em inglês (`/en/404`) precisa de uma regra na hospedagem para aparecer em endereços `/en/...` inexistentes (sem ela, a Vercel mostra a 404 em português). Não configuramos a Vercel, por regra.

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
| 08/12 | Código Pix "copia e cola" cadastrado (PT e EN), enviado pela Raphaela; o QR code do site já tinha exatamente o mesmo código (conferido lendo o QR) | Pedido explícito da Comunicação |
| 08/12 | Assinatura "Larissa" (Início) na Inter, como o resto do site (no Figma está em Google Sans Flex), em 17,2px para manter as 2 linhas do Figma (a 18px o português iria para 3 linhas) | Decisão da Comunicação: mesma fonte do site |
| 08/12 | Transparência: botão "Seja um apoiador" sem o ícone de copiar que aparece no Figma (sobra do botão do Pix) | Decisão da Comunicação |
| 08/12 | Menu principal nunca menor que 12px na tela (escala entre 1200 e 1440px) | Decisão delegada pela Comunicação; legibilidade |
| 08/12 | Links dos vídeos: Lídia https://youtu.be/MqifuDyQZ4E; Saúde Mental na APS https://youtu.be/xrfjFKeis2w | Enviados pela Comunicação |
| 08/12 | "Faça parte do impulso" em azul médio sobre branco (2,9:1) e texto branco sobre azul médio em "Seja um apoiador" (Apoie) mantidos como no Figma | Decisão consciente da Comunicação, abaixo do mínimo de contraste recomendado |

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

### Rodada 1 (08/12/2026) — 3 revisores novos, PT e EN, 1728 → 320px, texto × Figma, teclado, nitidez, SEO
- **Sem problemas:** nenhum texto diferente do Figma; nenhuma rolagem lateral em nenhuma largura; sem erros no console nem arquivos faltando; "pular para o conteúdo", foco visível, menus por teclado, troca de idioma mantendo a página, âncoras, vídeos pausáveis e parados com "reduzir movimento"; título, descrição, canonical, hreflang, imagem de compartilhamento e noindex nas 14 páginas; imagens nítidas em 2x (fora a lista conhecida de baixa resolução).
- **Encontrado (≈50 itens, 1 alto):**
  - texto do botão "Copiar código Pix" quebrando em 2 linhas (alto);
  - espaçamentos 10–60px diferentes do Figma em várias seções, sobretudo no inglês, onde os títulos têm menos linhas;
  - espaçamento do bloco "Faça parte do impulso" diferente por página;
  - posição de "Contact/English" no menu em inglês;
  - quebras de linha dos cartões do Conselho/Diretoria e dos cards "O que muda";
  - forma do valor "Cuidamos" sumindo no fundo claro;
  - fotos um pouco suaves no celular (tamanho pedido não considerava o recorte);
  - letreiro de logos sem botão de pausa;
  - âncoras escondidas sob o menu fixo;
  - áreas de toque < 44px;
  - carrossel perdendo o foco do teclado;
  - vídeo dos Relatórios mais baixo no site final;
  - textos muito pequenos na escala 1200px;
  - menu do celular sem fechar ao tocar fora.
- **Correções:** todas feitas (4 agentes em paralelo, por grupo de arquivos).

### Rodada 2 (08/12/2026) — 3 revisores novos + comparação site final × modo de teste nas 14 páginas
- **Sem problemas:** Saúde Mental, Apoie e Transparência a 1–3px do Figma; textos iguais ao Figma; sem rolagem lateral de 1728 a 320px; sem erros no console; Pix copia o código completo; posters dos vídeos aparecem antes do vídeo (versão menor no celular); site final idêntico ao de teste.
- **Encontrado e corrigido:**
  - menu do celular sumia e travava a página quando aberto depois de rolar; "Contato" não fechava o menu (alto);
  - Sobre nós descia até 32px (PT) / 66px (EN) em relação ao Figma — agora igual ao Figma;
  - rodapé: colunas do inglês fora do lugar; "Política de privacidade" e "© 2026" quebrando em 2 linhas (1200px e celular);
  - cards de "Palmeira das Missões" (Portal) cortados a 320px;
  - contorno de foco laranja com pouco contraste → contorno azul-escuro com faixa branca (aparece em qualquer fundo);
  - botões de pausa pequenos para o toque e cobrindo logos no celular;
  - "Soluções" no menu do celular anunciava estado errado para leitores de tela;
  - "Saúde Mental"/"Portal Impulso" no inglês marcados como português (pronúncia certa no leitor de tela);
  - vídeos do YouTube avisam que abrem em nova aba (leitor de tela);
  - Transparência no celular: ordem do Tab e "que" sozinho no título;
  - fotos do "Faça parte" levemente suaves no celular; nomes × cargos do time iguais na escala 1200px;
  - parágrafo da abertura da Início em inglês 5px abaixo do Figma.
- **Mantido (consciente):** sem JavaScript, as animações aparecem sem a imagem parada (raríssimo; carregar sempre deixaria o site mais lento).

### Rodada 3 (08/12/2026) — 1 revisor novo, conferindo as correções da 2ª + varredura geral (14 páginas, 1728 → 320px)
- **Sem problemas:** todas as correções da 2ª rodada funcionando (menu do celular, rodapé nas posições do Figma, contorno de foco em todos os fundos, botões de pausa, Sobre nós igual ao Figma); sem rolagem lateral; sem erros no console; um H1 por página; links no idioma certo; build sem erros nem avisos.
- **Encontrado e corrigido:**
  - menu do celular passava da tela em celulares deitados ou baixos (seletor de idioma inalcançável) — agora ocupa só o espaço livre e rola por dentro;
  - contorno de foco da faixa do topo quase invisível — agora desenhado por dentro da faixa;
  - anos dos documentos (Transparência) abaixo de 12px na escala 1200px, e dois tamanhos escritos direto no componente — movidos para `identidade.css`;
  - palavras curtas sozinhas na última linha de títulos no celular — títulos abaixo de 1200px evitam isso automaticamente.
- **Mantido (cosmético):** hifenização forte nos cards dos casos do Portal em colunas estreitas; logos de parceiros a 1,8–1,9x em 768px; menu do celular sem "prender" o Tab (Esc e toque fora fecham).
- **Resultado:** nada relevante restante.
