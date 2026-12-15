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
- [ ] Logos de outros financiadores novos, se a Comunicação decidir incluir: OpenAI Foundation (aguarda autorização), VélezReyes+, Instituto Beja, Família Impacta.
- [ ] Fotos das 9 pessoas novas do time (Mauricio Pantoja, Pedro Henrique, João Guilherme, Diana Carvalho, Natacha Ribeiro, Ravallany Soares, Leidiane Alves, Maria Luiza, Mary Matsumura): entram quando as fotos chegarem.
- [x] Inglês: textos novos da Comunicação aplicados em 15/12 (ver Decisões).
- [x] Animações em inglês: "ap below" corrigido para "Tap below" no vídeo e na capa de "portal-mensagem" (15/12). A tela do Portal em português dentro dos vídeos fica assim (é a própria ferramenta, em português). Animações sem versão em inglês não têm texto e usam a versão em português. Itens [mockup] (H6, H14, H15, H18–H21, P2, P19–P21) já estão em inglês dentro dos vídeos; não exigem mudança.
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
| 08/12 | Respostas da Comunicação: "Larissa Britto" (corrigido em 10/12 para "Brito"); 430 municípios; Relatório 2025 em destaque (sem o de 2026 por enquanto); "Cinira Marcondes"; "Saúde Mental" traduzido para "Mental Health" no inglês; inglês do Figma mantido onde difere do português | Decisão da Comunicação |
| 08/12 | Links: "Seja um município parceiro", "Entre em contato" (Portal) e "Gestores de saúde" → WhatsApp com mensagem "Olá! Vim pelo site da ImpulsoGov e quero saber mais sobre a parceria"; "Saiba mais" do Portal na Início → portal.impulsogov.org; "Seja um apoiador"/"Seja nosso parceiro" (Apoie), "Fale conosco", "Financiadores e parceiros" → contato@; Ouvidoria → ouvidoria@; Imprensa → imprensa@; vagas → impulsogov.inhire.app; LinkedIn da diretoria e do conselho | Enviados pela Comunicação |
| 08/12 | Doação: R$ 763 (um ano de vida saudável a mais) e R$ 570 (monitorar 1.000 pessoas com doenças crônicas por um ano); em inglês US$ 134 e US$ 100 (dólar a R$ 5,70, 04/12/2026 — provisório) | Pedido da Comunicação |
| 08/12 | "Portal Impulso" fica igual em inglês (nome do produto); "Mais de 410" mantido em 2025 na linha do tempo; Relatório 2025 só no destaque (fora da lista); texto da página "não encontrada" aprovado; nova foto do card "Seja um município parceiro" (enviada pela Comunicação); redes sociais (YouTube, LinkedIn, Instagram) | Decisão da Comunicação |
| 08/12 | Rodapé sem "Termos de Uso" e "Política de Privacidade" por enquanto (o site não coleta dados: sem formulários, cookies ou estatísticas). Se um dia entrar estatística de visitas, formulário ou newsletter, a Política de Privacidade passa a ser necessária (LGPD) | Decisão da Comunicação |
| 08/12 | Foto nova do card "Seja um município parceiro" usada como enviada (camisa rosa; no Figma a camisa aparece clara) | Decisão da Comunicação |
| 15/12 | Relatório Anual 2024 em inglês (versão comprimida, 3 MB) no site. Transparência sem pendências | Enviado pela Comunicação |
| 15/12 | Revisão do time (PT): (1) foto da abertura de Sobre nós trocada (era a mesma da seção Transparência da Início) pela foto do banco de imagens indicada pela Comunicação (pai e criança, DSC07930); (2) descrição da ImpulsoGov no rodapé = 1ª frase do "Sobre a ImpulsoGov" do release de 11/12/2026; (3) "pode salvar uma vida" (Início): no Figma o texto dessa seção usa #092226, quase preto — trocado pelo azul-escuro da marca (#114355), título e parágrafo; (4) títulos sem ponto final em todo o português (inclui o bloco "Faça parte do impulso / Cada um do seu jeito" e a frase do rodapé); pontos no meio do título ficam (ex.: "Dados podem salvar vidas. Seu apoio torna isso possível"); a citação da Lídia (Apoie) mantém a pontuação | Pedido da Comunicação |
| 15/12 | Foto da abertura de Sobre nós trocada de novo: a Comunicação não gostou da do pai e criança e escolheu a do abraço entre profissional de saúde e senhora (enviada na conversa, 2000×1333; recortada para 1586×1152). Descrição: "Profissional de saúde e uma senhora abraçadas, sentadas lado a lado" (EN provisória) | Pedido da Comunicação |
| 15/12 | Logos novos de parceiros (pasta do Drive da Comunicação): Centro para Mudanças Exponenciais, UBS Optimus Foundation e TAN Salus — no fim do letreiro da Início e da grade "Nossos parceiros atuais" (Apoie), em português e inglês. Recoloridos no azul-escuro usado nos outros logos do site (como no Figma); arquivos originais coloridos ficam no Drive | Pedido da Comunicação |
| 15/12 | Celular (até 640px): números da abertura da Início (+430, 4M, 4x) em cartões baixos, número à esquerda e legenda ao lado (número em 44px); diretoria e conselho em 2 cartões por linha, com nome e cargo embaixo da foto (a forma decorativa do conselho volta a aparecer, completando a última linha). Computador e tablet sem mudança. Tamanhos novos em `identidade.css` (`--tamanho-numero-celular`, `--tamanho-nome-celular`) | Pedido da Comunicação |
| 15/12 | Animações da Início (PT): acento colocado direto no vídeo e na capa, na mesma fonte (Inter) e cor do texto — "mensagens enviadas à população*" (Mensagem) e "Veja como está o desempenho…" (Portal). A frase "Acompanhe como esta o envio…" não aparece na parte visível da animação. A animação da página Portal Impulso já estava com "à população" | Pedido da Comunicação |
| 15/12 | Conselho (PT): cargos com o mesmo padrão da diretoria — cargo em minúscula, nomes de instituições e departamentos em maiúscula ("Diretor sênior de programas globais do Child Mind Institute", "Gerente de tecnologias avançadas para equidade em saúde no Hospital Israelita Albert Einstein", "… e conselheiro do Insper e da ImpulsoGov") | Pedido da Comunicação |
| 15/12 | Textos revisados pós-diretoria (português) em Início, Sobre nós, Apoie e Transparência, conforme a tabela da Comunicação (H1–H14, S1–S10, T1–T8, A1–A6, TR1–TR3). "+430" (H2) e "Relatório Anual 2025" (TR3) já estavam assim. "a população" (H12) e "esta" (H15) estão dentro das animações (vídeo): corrigidos no próprio vídeo e na capa — ver linha abaixo. O bloco "Faça parte do impulso" é o mesmo em todas as páginas, então o texto e o botão novos ("Apoie nosso trabalho →") aparecem também em Portal Impulso e Saúde Mental. Novas quebras de linha: "Do dado à ação, / em um só lugar." e "Identifique e apoie, / sem deixar ninguém / para trás." | Pedido da Comunicação |
| 15/12 | Time (Sobre nós): lista do documento "ImpulsoGov - Equipe" da Comunicação. Saíram Ana Paula Araujo, Evelyn Bitencourt, Juliana Ramalho, Krislaine Varela, Marília Mugnol e Roberta Thompson (português e inglês). Em português, abaixo do nome aparece a área (ex.: "Operações"), como no documento. Nomes mantidos como estavam no site (o documento traz alguns nomes completos, ex.: "Ari Cunha Freire"). Pessoas novas sem foto ficam de fora até as fotos chegarem | Pedido da Comunicação |
| 15/12 | Animação "Portal" da Home (PT): corrigido "Dasboard" → "Dashboard" no vídeo e na capa. O arquivo enviado estava em 1x (1170 px); a correção foi feita sobre a versão 2x, usando a palavra certa da animação em inglês | Pedido da Comunicação |
| 15/12 | Textos em inglês da Comunicação ("Atualização de textos… versão em inglês"): F1–F2, C1–C4, H1–H24 (exceto H9, mantido "people depend exclusively on the public healthcare system" a pedido; H6/H14/H15/H18–H21 estão dentro dos vídeos), P1–P18 (P2, P19–P21 nos vídeos; P13 não existia), M1–M12, S1–S10, T1–T8, áreas do time traduzidas, A1–A12 (doações em R$ 763 e R$ 570), TR1–TR4. Quebras de linha escolhidas: "Care that finds / people first.", "From data to action, / all in one place.", "Identify and support. / Leave no one behind.", "Who needs care first, / name by name", "Palmeira das Missões brought prevention / to more people." | Pedido da Comunicação |
| 15/12 | Ajustes da Comunicação (PT): Início — "cuidado do Sistema Único de Saúde" (evita repetir "SUS" do título); Sobre nós — texto da abertura reescrito a pedido, sem repetir "SUS" e mais inspiracional ("Milhões de pessoas contam com a saúde pública…"); linha do tempo com estado entre parênteses (Aracaju (SE), Recife (PE), Santos (SP)), "Fundação da ImpulsoGov" em 2019 e "+430 municípios já apoiados" em 2026; prêmios: Mulago no lugar do doebem no alto (doebem foi para a esquerda); Apoie — botão de "Dados podem salvar vidas" agora "Apoie nosso trabalho →" (mesmo e-mail de contato) | Pedido da Comunicação |
| 15/12 | Inglês: "430+" (número antes do "+") é o padrão em todo o site em inglês — forma mais usada em sites em inglês. "Larissa Brito" (um T) em português e inglês, conforme os textos mais recentes enviados pela Comunicação | Pedido da Comunicação |
| 15/12 | Inglês, a pedido da Comunicação: linha do tempo — 2019 "ImpulsoGov founded · Aracaju partnership" e 2026 "430+ cities supported to date" (sem estados entre parênteses: público estrangeiro); prêmios com os internacionais no alto (Mulago e MIT Solve; Melhores ONGs foi para baixo, no lugar do MIT); Apoie — botão de "Data can save lives" agora "Support our work →". Texto da Início e abertura de Sobre nós em inglês ficam como estão. Fotos e logos iguais ao português (conferido) | Pedido da Comunicação |
| 15/12 | Apoie (inglês): asterisco em "Scan with your bank's app*" e nota pequena no cartão do Pix explicando que o Pix só funciona com conta bancária no Brasil, com o e-mail de contato para doações do exterior. Texto final aprovado (versão curta): "*Pix only works with Brazilian bank accounts. To donate from abroad, email contato@impulsogov.org." Campos opcionais `nota` e `nota_email` em `doacao.pix` (o português não usa). O código Pix não mudou | Pedido da Comunicação |
| 15/12 | Inglês: títulos sem ponto final (24 títulos, inclui "Be part of it, in your own way" e a frase do rodapé); pontos no meio do título ficam; a citação da Lídia mantém a pontuação. Home (PT e EN): título e texto da seção Portal Impulso ("Do dado à ação" / "From data to action", "Identifique e apoie") e a letra do botão "Saiba mais" passam do preto do Figma para o azul-escuro da marca (`--cor-texto-produto` em identidade.css). Inglês: "From data to action," cabe em uma linha no computador (antes quebrava em 3). Saúde Mental (EN): depoimento da Dona Zilda em um parágrafo só, como o da Débora | Pedido da Comunicação |
| 15/12 | Saúde Mental (EN): título do vídeo encurtado para "Mental health is the 4th most common reason / for primary care appointments in Brazil" ("appointments" deixa claro que são atendimentos, não visitas em casa). Depoimento da Dona Zilda em 2 parágrafos nos dois idiomas (sem a quebra de linha depois de "Sergipe."). Menu do topo continua preto, como no Figma; todos os outros textos usam as cores da paleta | Pedido da Comunicação |
| 15/12 | Revisão da Samara: Início no celular (PT e EN) intercala explicação e dado (gestores → "1 prevenção a cada 10 min" → SUS → "1 vida salva por dia"); Transparência (PT e EN) com os logos de Centro para Mudanças Exponenciais, UBS Optimus Foundation e TAN Salus no fim da grade "Quem já apoiou" | Pedido da Comunicação |
| 15/12 | Inglês: valores em dólar pela cotação de 15/12/2026 (R$ 5,77 por US$, dólar comercial do dia): "more than US$7.9 million" (Apoie), US$132 e US$99 nos valores de doação (só em dólar, também junto do Pix) e "US$7.9M in donations since 2020" (Sobre nós). Logo da UBS Optimus Foundation um pouco maior na grade "Nossos parceiros atuais" (Apoie, PT e EN), onde já estava | Pedido da Comunicação |
| 14/12 | Logos: BNDES e IDIS saem de "parceiros atuais" (Início e Apoie, PT e EN) e ficam só em "Quem já apoiou" (Transparência). Instituto Betty e Jacob Lafer continua nos atuais: no CRM de RI está como "Atual / Em renovação". Novos financiadores ainda sem logo no site: OpenAI Foundation (aguarda autorização de uso do logo), VélezReyes+, Instituto Beja, Família Impacta, UBS Optimus Foundation, Tan Sallus | Decisão da Comunicação; status conferido no Notion de RI |
| 14/12 | Faixa do topo ("Baixe agora o Relatório Anual…") retirada do site, em português e inglês: "não vamos ter ela no novo site". O código continua pronto caso volte (bloco `faixa_topo` em `comum.yaml`) | Decisão da Comunicação |
| 14/12 | Fotos do conselho da pasta do Drive (11/12): são as mesmas fotos que já estão no site, que vieram do Figma já recortadas com o fundo claro e em tamanho igual ou maior. Mantidas as do site; trocar quando chegarem versões em alta | Comparação feita pelo Claude; a Comunicação pediu para usar "por enquanto" |
| 14/12 | Transparência: documentos colocados no site (`public/documentos/`), conforme a tabela enviada pela Bruna. Demonstrações Financeiras 2020–2025 (2023 e 2025 novas); Auditadas 2021–2025 (2021 trocada pelo relatório da KPMG; 2025 da BDO, nova; 2020 não se aplica, exercício não auditado); Relatórios Anuais 2025 (PT/EN), 2024 (PT), 2023 (PT/EN), 2021 (PT); Política de Proteção de Dados, Estatuto e Código de Ética. Relatórios 2020–2022 só em português | Pedido da Comunicação (Bruna) |
| 10/12 | Tiradas as etiquetas "Acompanhamento em tempo real" (Portal) e "Vídeo" (Saúde Mental). Nome confirmado: "Larissa Brito" (com um T), em todo o site e nos dois idiomas. Quebras de linha dos títulos novos aprovadas. Inglês do Portal Impulso e de Saúde Mental traduzido dos novos textos, marcado `# TRADUÇÃO PROVISÓRIA (texto novo de 09/12)`; o título da abertura do Portal em inglês ficou o do Figma (sem ponto final), que já corresponde ao novo título em português e cabe em 2 linhas | Decisão da Comunicação |
| 09/12 | Novos textos do Portal Impulso e de Saúde Mental (português), enviados pela Comunicação | Pedido da Comunicação |
| 08/12 | Conselho fica com as fotos atuais; logos com os arquivos atuais, por enquanto | Decisão da Comunicação |
| 08/12 | Menu principal nunca menor que 12px na tela (escala entre 1200 e 1440px) | Decisão delegada pela Comunicação; legibilidade |
| 08/12 | Links dos vídeos: Lídia https://youtu.be/MqifuDyQZ4E; Saúde Mental na APS https://youtu.be/xrfjFKeis2w | Enviados pela Comunicação |
| 08/12 | "Faça parte do impulso" em azul médio sobre branco (2,9:1) e texto branco sobre azul médio em "Seja um apoiador" (Apoie) mantidos como no Figma | Decisão consciente da Comunicação, abaixo do mínimo de contraste recomendado |

## Dúvidas em aberto (para a Comunicação)
2. Traduções provisórias em inglês (títulos de aba, descrições do Google, descrições de imagens, avisos, 404, valores de doação em dólar): marcadas com `# TRADUÇÃO PROVISÓRIA` em `src/content/en/`.
7. Inglês do Portal Impulso e de Saúde Mental: tradução provisória dos novos textos (10/12), marcada `# TRADUÇÃO PROVISÓRIA (texto novo de 09/12)` — revisar.
6. Doação em inglês: usar uma cotação média do ano (ou a mesma que o financeiro usa nos relatórios) em vez da cotação de um dia — aguardando o valor da cotação.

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
