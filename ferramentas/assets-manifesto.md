# Manifesto de assets — imagens do site (re-export do Figma)

Figma file `j1Yi9S8U2OnLIbMYVLNXg0`. Display sizes are CSS px at a 1728 viewport. Pixel sizes were measured with PIL. SVGs were cleaned (`preserveAspectRatio="none"`, `overflow` and inline `style` removed from the root), all have a viewBox, none has a baked background, and all were checked with a Playwright render.

Total: 216 files.

| new path | replaces old file | Figma node id | format | pixel size | display size at 1728 | notes |
|---|---|---|---|---|---|---|
| `comum/apoie-faixa-forma-1.svg` | comum/apoie-faixa-imagens.png (split) | 364:6785 | SVG | vector, viewBox 245.834×246.842 | 246×247 | #EFF5F9, at (60,611). |
| `comum/apoie-faixa-forma-2.svg` | comum/apoie-faixa-imagens.png (split) | 364:6784 | SVG | vector, viewBox 246.842×246.842 | 246×247 | #EFF5F9 circle, at (606,611). |
| `comum/apoie-faixa-forma-3.svg` | comum/apoie-faixa-imagens.png (split) | 364:6786 | SVG | vector, viewBox 245.834×246.842 | 246×247 | #90D4DA, at (1152,611). |
| `comum/apoie-faixa-foto-1.png` | comum/apoie-faixa-imagens.png (split) | 364:6787 | PNG | 496×498 RGBA | ~247×247 | Masked cutout, 2x, at (332,608) in section 364:6773 (bg #2EA6BC). |
| `comum/apoie-faixa-foto-2.png` | comum/apoie-faixa-imagens.png (split) | 364:6781 | PNG | 494×494 RGBA | ~247×247 | Masked cutout, 2x, at (879,611) in section 364:6773 (bg #2EA6BC). |
| `comum/apoie-faixa-foto-3.png` | comum/apoie-faixa-imagens.png (split) | 364:6778 | PNG | 490×494 RGBA | ~247×247 | Masked cutout, 2x, at (1424,611) in section 364:6773 (bg #2EA6BC). |
| `comum/apoie-faixa-simbolo.svg` | comum/apoie-faixa-imagens.png (split) | 364:6791 | SVG | vector, viewBox 136.396×68.1957 | 136×68 | At (661,701) in 364:6773. |
| `comum/apoie-hero-forma.svg` | (new; was baked into the photo) | 364:2740 | SVG | vector, viewBox 665×672 | 665×672 |  |
| `comum/apoie-hero-lidia.png` | comum/apoie-hero-lidia.jpg | section 364:2739 | PNG | 1798×1272 RGBA | 899×636 | Masked cutout, 2x (mask r26.4 at (718,161) in the section, bg #EFF5F9). The teal shape apoie-hero-forma.svg (364:2740, rotated 90°) is at (996,187). **The play icon is baked into the raw screenshot** (see Problems). Source ~1373px for 1798. |
| `comum/apoie-sessao2-fundo.jpg` | comum/apoie-sessao2-fundo.jpg | 364:2747 | JPG | 3456×1788 | 1728×894 | Raw crop (source 3310). |
| `comum/apoie-sessao6-fundo-2.jpg` | (new) | 368:7417 | JPG | 3456×1716 | 1728×858 | Alternate background slide. |
| `comum/apoie-sessao6-fundo-3.jpg` | (new) | 368:7418 | JPG | 3456×1716 | 1728×858 | Alternate. Source 2349 → upscaled, a little under 2x. |
| `comum/apoie-sessao6-fundo.jpg` | comum/apoie-sessao6-fundo.jpg | 368:7419 | JPG | 3456×1716 | 1728×858 | Image "1" (kitchen). |
| `comum/aspas-laranja.svg` | comum/aspas-laranja.png | testimonials | SVG | vector, viewBox 79.5735×84.4587 | 80×84 |  |
| `comum/aspas-verde.svg` | comum/aspas-verde.png | testimonials | SVG | vector, viewBox 79.5735×84.4587 | 80×84 |  |
| `comum/brasao-palmeira-das-missoes.png` | comum/brasao-palmeira-das-missoes.png | 438:8241 (visible fill 7512ae5c) | PNG | 654×582 RGBA | 121×108 | Original raw. |
| `comum/conselho-forma.svg` | comum/conselho-forma.png | Sobre | SVG | vector, viewBox 278.844×279 | 279×279 |  |
| `comum/conselho-giovanni.jpg` | comum/conselho-giovanni.jpg | 364:3998 | JPG | 756×1120 | 378×560 | Card photo on #EFF5F9, r16; info box is HTML. Source 1181px → OK; saturation +0.07 approximated. |
| `comum/conselho-luana.jpg` | comum/conselho-luana.jpg | 364:3991 | JPG | 756×1120 | 378×560 | Card photo on #EFF5F9, r16 (CSS); the white info box is HTML. Source covers 540px across the 756 output → **LOW-RES**. |
| `comum/conselho-marcia.jpg` | comum/conselho-marcia.jpg | 364:3977 | JPG | 756×1120 | 378×560 | Card photo on #EFF5F9, r16 (CSS); the white info box is HTML. Source covers 123px across the 756 output → **LOW-RES**. |
| `comum/conselho-moises.jpg` | comum/conselho-moises.jpg | 364:3984 | JPG | 756×1120 | 378×560 | Card photo on #EFF5F9, r16 (CSS); the white info box is HTML. Source covers 316px across the 756 output → **LOW-RES**. |
| `comum/conselho-paulo.jpg` | comum/conselho-paulo.jpg | 364:3970 | JPG | 756×1120 | 378×560 | Card photo on #EFF5F9, r16 (CSS); the white info box is HTML. Source covers 344px across the 756 output → **LOW-RES**. |
| `comum/cta-apoiador.jpg` | comum/cta-apoiador.jpg | 364:3323 (visible fill) | JPG | 1588×610 | 794×305 | Same treatment as cta-municipio. |
| `comum/cta-municipio.jpg` | comum/cta-municipio.jpg | 364:3319 (visible fill) | JPG | 1588×610 | 794×305 | Button removed (it is HTML). The hole was filled by a colour-mapped raster of the unfiltered image. Card bg white, r20 (CSS). **LOW-RES** source (832×1032). |
| `comum/diretoria-araceli.jpg` | comum/diretoria-araceli.jpg | 364:3959 | JPG | 756×1120 | 378×560 | Card photo on #EFF5F9, r16; info box is HTML. Source ~2430px → OK. |
| `comum/diretoria-forma.svg` | comum/diretoria-forma.png | 364:3967 | SVG | vector, viewBox 93×93 | 93×93 |  |
| `comum/diretoria-isabel.jpg` | comum/diretoria-isabel.jpg | 364:3945 | JPG | 756×1120 | 378×560 | Card photo on #EFF5F9, r16; info box is HTML. Source ~2430px → OK. |
| `comum/diretoria-joao.jpg` | comum/diretoria-joao.jpg | 364:3938 | JPG | 756×1120 | 378×560 | Card photo on #EFF5F9, r16; info box is HTML. Source ~2430px → OK. |
| `comum/diretoria-victor.jpg` | comum/diretoria-victor.jpg | 364:3952 | JPG | 756×1120 | 378×560 | Card photo on #EFF5F9, r16; info box is HTML. Source ~2430px → OK. |
| `comum/favicon.svg` | (new) | symbol (simbolo-impulsogov) | SVG | vector, viewBox 104.998×104.998 | — | Square viewBox, centred, #114355. |
| `comum/forma-arco-hover.svg` | (new) | footer shapes (hover variant) | SVG | vector, viewBox 70×69 | 68×69 | Hover state (colour or rotation changes); swap it in on :hover. |
| `comum/forma-arco.svg` | comum/forma-arco.png | footer shapes | SVG | vector, viewBox 70×69 | 68×69 | Resting state. |
| `comum/forma-circulo-hover.svg` | (new) | footer shapes (hover variant) | SVG | vector, viewBox 68×69 | 68×69 | Hover state (colour or rotation changes); swap it in on :hover. |
| `comum/forma-circulo.svg` | comum/forma-circulo.png | footer shapes | SVG | vector, viewBox 68×69 | 68×69 | Resting state. |
| `comum/forma-d-duplo-hover.svg` | (new) | footer shapes (hover variant) | SVG | vector, viewBox 68×69 | 68×69 | Hover state (colour or rotation changes); swap it in on :hover. |
| `comum/forma-d-duplo.svg` | comum/forma-d-duplo.png | footer shapes | SVG | vector, viewBox 68×69 | 68×69 | Resting state. |
| `comum/forma-folha-hover.svg` | (new) | footer shapes (hover variant) | SVG | vector, viewBox 68×70.2626 | 68×69 | Hover state (colour or rotation changes); swap it in on :hover. |
| `comum/forma-folha.svg` | comum/forma-folha.png | footer shapes | SVG | vector, viewBox 68×70.2626 | 68×69 | Resting state. |
| `comum/formas-divisoria.svg` | comum/formas-divisoria.png |  | SVG | vector, viewBox 211×36.2441 | 211×36 |  |
| `comum/formas-saude-mental.svg` | comum/formas-saude-mental.png | Saúde | SVG | vector, viewBox 542×175.325 | 542×175 |  |
| `comum/home-atendimento-forma.svg` | comum/home-atendimento.png (shape part) | 364:3470 | SVG | vector, viewBox 263×265 | 263×265 | #EF8264 arch. |
| `comum/home-atendimento-foto.png` | comum/home-atendimento.png (photo part) | Home sec.3 (from 364:3461) | PNG | 527×530 RGBA | 263×265 | Masked cutout, 2x. Photo at −0.4,0 from the shape; card #114355 r24 (CSS). |
| `comum/home-desafio.png` | comum/home-desafio.jpg | 364:3496 | PNG | 890×890 RGBA | 445×445 | Colour from Figma PNG export (filters kept), alpha from the mask. The "170 milhões" box is HTML: #114355, r18, 320×244 at (135,355) inside the 445×445 group. |
| `comum/home-divisoria-1.svg` | comum/home-divisoria-1.png | Home | SVG | vector, viewBox 1197×199 | 1197×199 |  |
| `comum/home-divisoria-2.svg` | comum/home-divisoria-2.png | Home | SVG | vector, viewBox 895×130 | 895×130 |  |
| `comum/home-larissa.png` | comum/home-larissa.png | 364:3362 | PNG | 255×255 RGBA | 84×84 | 3x masked cutout. |
| `comum/home-saude-mental-fundo.jpg` | comum/home-saude-mental-fundo.jpg | 364:3352 | JPG | 2986×1892 | 1493×946 | Covers only the image half (x 0..1493). The right side is the navy overlay 364:3353 (CSS). |
| `comum/home-transparencia-forma.svg` | comum/home-transparencia.png (shape) | 364:3330 | SVG | vector, viewBox 389.179×418.03 | 389×418 | Navy #114355 arch. |
| `comum/home-transparencia-foto.png` | comum/home-transparencia.png (photo) | Home transparência group 364:3328 | PNG | 778×963 RGBA | 389×481 | Masked cutout, 2x. Layers (bottom→top): box #EFF5F9 r20 (CSS) → home-transparencia-forma.svg at (0,63) → this photo → home-transparencia-simbolo.svg at (313,274), all relative to group 364:3328. |
| `comum/home-transparencia-simbolo.svg` | comum/home-transparencia.png (symbol) | 364:3334 | SVG | vector, viewBox 166×166.093 | 166×166 |  |
| `comum/home-vida-salva-forma.svg` | comum/home-vida-salva.png (shape part) | Home sec.3 (from 364:3461) | SVG | vector, viewBox 264.442×264.59 | 264×265 | #2EA6BC double-D behind the photo. |
| `comum/home-vida-salva-foto.png` | comum/home-vida-salva.png (photo part) | Home sec.3 mask group (section-level SVG 364:3461) | PNG | 529×529 RGBA | 264×264 | Masked photo cutout, 2x. Part 2 of 3: card #114355 r24 (CSS) → home-vida-salva-forma.svg → this photo at +0.2,+0.4 from the shape. |
| `comum/icone-instagram.svg` | comum/icone-instagram.png | footer | SVG | vector, viewBox 32.88×32.88 | 33×33 |  |
| `comum/icone-linkedin-escuro.svg` | comum/icone-linkedin-escuro.png | team cards | SVG | vector, viewBox 24×24 | 24×24 |  |
| `comum/icone-linkedin.svg` | comum/icone-linkedin.png | footer | SVG | vector, viewBox 32.88×32.88 | 33×33 |  |
| `comum/icone-play.svg` | (new; baked into the old cover) | Saúde/Apoie | SVG | vector, viewBox 174×174 | 174×174 | Has a `backdrop-filter` blur in a foreignObject, which does not work through <img>. Use inline SVG or a CSS backdrop-filter. |
| `comum/icone-portal-impulso.svg` | comum/icone-portal-impulso.png | Portal | SVG | vector, viewBox 36.6238×18.3116 | 37×18 |  |
| `comum/icone-youtube.svg` | comum/icone-youtube.png | footer | SVG | vector, viewBox 32.88×32.88 | 33×33 |  |
| `comum/linha-do-tempo.svg` | comum/linha-do-tempo.png | Sobre | SVG | vector, viewBox 1789×153 | 1789×153 |  |
| `comum/logo-impulsogov-rodape.svg` | comum/logo-impulsogov-rodape.png | footer | SVG | vector, viewBox 391×69.6993 | 391×70 |  |
| `comum/logo-impulsogov.svg` | comum/logo-impulsogov.png | header | SVG | vector, viewBox 183×32.0348 | 183×32 |  |
| `comum/logos/100x-impact-accelerator.png` | logos/card-100x-impact-accelerator.png + logos/apoie-100x-impact-accelerator.png + logos/100x-impact-accelerator.png | 364:2963/364:2592/299:1555 (0cd8d9a3 500x150), letreiro 273:1332 | PNG | 500×150 RGBA | 176.5×52.9 | Original raw 009df982. Cards: Transparência 307×140 #FFFFFF r18; Apoie 298×140 #EFF5F9 r18. Logo only. |
| `comum/logos/aiep.png` | logos/card-aiep.png + logos/apoie-aiep.png + logos/aiep.png | 364:2965/364:2594 (b374ee46 500x210), letreiro 273:1333 | PNG | 750×316 RGBA | 133.5×56.1 | Original raw 10d8b825. Cards: Transparência 307×140 #FFFFFF r18; Apoie 298×140 #EFF5F9 r18. Logo only. |
| `comum/logos/albert-einstein.png` | logos/card-albert-einstein.png | 364:3001 | PNG | 500×384 RGBA | 136×104 | Original raw dbb5f48e. Cards: Transparência 307×140 #FFFFFF r18; Apoie 298×140 #EFF5F9 r18. Logo only. |
| `comum/logos/arapyau.png` | logos/card-arapyau.png | 364:3003 | PNG | 348×145 RGBA | 242×101 | Original raw fdfe28be. Cards: Transparência 307×140 #FFFFFF r18; Apoie 298×140 #EFF5F9 r18. Logo only. **Below 2x** (1.44x; this is the original upload). |
| `comum/logos/artemisia.png` | logos/card-artemisia.png | 364:3005 | PNG | 500×222 RGBA | 204×90 | Original raw 5b97e3ec. Cards: Transparência 307×140 #FFFFFF r18; Apoie 298×140 #EFF5F9 r18. Logo only. |
| `comum/logos/astrazeneca.png` | logos/card-astrazeneca.png + logos/astrazeneca.png | 364:2961 (63d7dcb1 500x136), letreiro 273:1331 | PNG | 750×203 RGBA | 213.5×58.1 | Original raw 7613bab4. Cards: Transparência 307×140 #FFFFFF r18; Apoie 298×140 #EFF5F9 r18. Logo only. |
| `comum/logos/bndes.png` | logos/card-bndes.png + logos/apoie-bndes.png + logos/bndes.png | 364:2967/364:2596 (f5c2a733 500x216), letreiro 273:1334 | PNG | 750×325 RGBA | 209.5×90.5 | Original raw 6ad81d72. Cards: Transparência 307×140 #FFFFFF r18; Apoie 298×140 #EFF5F9 r18. Logo only. |
| `comum/logos/cbl.png` | logos/card-cbl.png + logos/cbl.png | 364:2969 (FILL-cropped to 202x60 in card), letreiro 273:1335 | PNG | 750×422 RGBA | 242.1×136.2 | Original raw 0ca7b19f. Cards: Transparência 307×140 #FFFFFF r18; Apoie 298×140 #EFF5F9 r18. Logo only. In the Transparência card it is shown FILL-cropped to 202×60 (object-fit: cover). |
| `comum/logos/clp.png` | logos/card-clp.png | 364:3007 | PNG | 300×133 RGBA | 160.2×71 | Original raw 5b519187. Cards: Transparência 307×140 #FFFFFF r18; Apoie 298×140 #EFF5F9 r18. Logo only. **Below 2x** (1.87x; this is the original upload). |
| `comum/logos/co-impact-depoimento.svg` | logos/co-impact-depoimento.png | 299:1551 | SVG | vector, viewBox 110.096×46 | 110×46 | Vector, Home testimonial carousel signature. |
| `comum/logos/co-impact.png` | logos/card-co-impact.png + logos/apoie-co-impact.png | 364:2999 (raster, Transparencia); Apoie uses vector co-impact.svg | PNG | 500×209 RGBA | 144×60 | Original raw c4222f09. Cards: Transparência 307×140 #FFFFFF r18; Apoie 298×140 #EFF5F9 r18. Logo only. |
| `comum/logos/co-impact.svg` | logos/apoie-co-impact.png | 364:2589 | SVG | vector, viewBox 162×67.6866 | 162×68 | Vector (Apoie card). The Transparência card uses the raster co-impact.png. |
| `comum/logos/conasems.png` | logos/card-conasems.png + logos/apoie-conasems.png | 364:3009/364:2713 | PNG | 500×85 RGBA | 232×39 | Original raw 9cfd5a8e. Cards: Transparência 307×140 #FFFFFF r18; Apoie 298×140 #EFF5F9 r18. Logo only. |
| `comum/logos/fnp.png` | logos/card-fnp.png | 364:3011 | PNG | 400×100 RGBA | 172×43 | Original raw 605d6532. Cards: Transparência 307×140 #FFFFFF r18; Apoie 298×140 #EFF5F9 r18. Logo only. |
| `comum/logos/fundacao-behring.png` | logos/card-fundacao-behring.png | 364:3013 | PNG | 386×112 RGBA | 180×52 | Original raw f20fcf38. Cards: Transparência 307×140 #FFFFFF r18; Apoie 298×140 #EFF5F9 r18. Logo only. |
| `comum/logos/fundacao-lemann.png` | logos/card-fundacao-lemann.png + logos/apoie-fundacao-lemann.png + logos/fundacao-lemann.png | 364:2971/364:2614 (6619323b 392x122), letreiro 273:1336 | PNG | 392×122 RGBA | 178.9×55.7 | Original raw c95807a8. Cards: Transparência 307×140 #FFFFFF r18; Apoie 298×140 #EFF5F9 r18. Logo only. |
| `comum/logos/idis.png` | logos/card-idis.png + logos/apoie-idis.png + logos/idis.png | 364:2973/364:2616 (6a377603 500x268), letreiro 273:1337 | PNG | 750×402 RGBA | 176.5×94.6 | Original raw d22abea0. Cards: Transparência 307×140 #FFFFFF r18; Apoie 298×140 #EFF5F9 r18. Logo only. |
| `comum/logos/ieps.png` | logos/card-ieps.png + logos/apoie-ieps.png + logos/ieps.png | 364:2975/364:2618 (0d25aadb 500x130), letreiro 273:1338 | PNG | 750×195 RGBA | 184.6×48 | Original raw 133bf4a3. Cards: Transparência 307×140 #FFFFFF r18; Apoie 298×140 #EFF5F9 r18. Logo only. |
| `comum/logos/inloco.png` | logos/card-inloco.png | 364:3015 | PNG | 412×122 RGBA | 128×38 | Original raw 33e6ea93. Cards: Transparência 307×140 #FFFFFF r18; Apoie 298×140 #EFF5F9 r18. Logo only. |
| `comum/logos/insper.png` | logos/card-insper.png + logos/apoie-insper.png + logos/insper.png | 364:2977/364:2620 (4c1930ea 250x97 same), letreiro 273:1339 | PNG | 250×97 RGBA | 130×50 | Original raw ac948ecf. Cards: Transparência 307×140 #FFFFFF r18; Apoie 298×140 #EFF5F9 r18. Logo only. **Below 2x** (1.92x; this is the original upload). |
| `comum/logos/instituto-betty-e-jacob-lafer.png` | logos/card-instituto-betty-e-jacob-lafer.png + logos/apoie-instituto-betty-e-jacob-lafer.png | 364:2979/364:2622 | PNG | 500×335 RGBA | 148×99 | Original raw 025aeb99. Cards: Transparência 307×140 #FFFFFF r18; Apoie 298×140 #EFF5F9 r18. Logo only. |
| `comum/logos/instituto-cactus.png` | logos/card-instituto-cactus.png | 364:2981 | PNG | 500×178 RGBA | 176.5×62.8 | Original raw 9adcaef2. Cards: Transparência 307×140 #FFFFFF r18; Apoie 298×140 #EFF5F9 r18. Logo only. |
| `comum/logos/instituto-devive.png` | logos/card-instituto-devive.png + logos/apoie-instituto-devive.png + logos/instituto-devive.png | 364:2983/364:2707/299:1559 | PNG | 500×137 RGBA | 176.5×48.3 | Original raw d5790bf0. Cards: Transparência 307×140 #FFFFFF r18; Apoie 298×140 #EFF5F9 r18. Logo only. |
| `comum/logos/instituto-dynamo.png` | logos/card-instituto-dynamo.png + logos/apoie-instituto-dynamo.png | 364:2985/364:2709 | PNG | 500×67 RGBA | 200×27 | Original raw 46295345. Cards: Transparência 307×140 #FFFFFF r18; Apoie 298×140 #EFF5F9 r18. Logo only. |
| `comum/logos/instituto-opy.png` | logos/card-instituto-opy.png | 364:3017 | PNG | 158×200 RGBA | 72×92 | Original raw bfc9bc1d. Cards: Transparência 307×140 #FFFFFF r18; Apoie 298×140 #EFF5F9 r18. Logo only. |
| `comum/logos/instituto-votorantim.png` | logos/card-instituto-votorantim.png | 364:2987 | PNG | 500×183 RGBA | 176.5×64.6 | Original raw 9796fb51. Cards: Transparência 307×140 #FFFFFF r18; Apoie 298×140 #EFF5F9 r18. Logo only. |
| `comum/logos/j-j-foundation.png` | logos/card-j-j-foundation.png + logos/apoie-j-j-foundation.png | 364:2997 (raster, Transparencia); Apoie uses vector j-j-foundation.svg | PNG | 500×143 RGBA | 196×56 | Original raw e036323d. Cards: Transparência 307×140 #FFFFFF r18; Apoie 298×140 #EFF5F9 r18. Logo only. |
| `comum/logos/j-j-foundation.svg` | logos/apoie-j-j-foundation.png | 364:2598 | SVG | vector, viewBox 191.75×104 | 192×104 | Vectorized (Apoie). Transparência uses the raster j-j-foundation.png. |
| `comum/logos/msd.png` | logos/card-msd.png + logos/apoie-msd.png + logos/msd.png | 364:2989/364:2716/299:1553 | PNG | 500×187 RGBA | 144×54 | Original raw b7fc7efc. Cards: Transparência 307×140 #FFFFFF r18; Apoie 298×140 #EFF5F9 r18. Logo only. |
| `comum/logos/mulago.png` | logos/card-mulago.png + logos/apoie-mulago.png + logos/mulago.png | 364:2959/364:2587 (946ac668 500x105), letreiro 273:1330 | PNG | 600×126 RGBA | 193.7×40.7 | Original raw a320f1e5. Cards: Transparência 307×140 #FFFFFF r18; Apoie 298×140 #EFF5F9 r18. Logo only. |
| `comum/logos/novo-nordisk.png` | logos/card-novo-nordisk.png | 364:3019 | PNG | 500×356 RGBA | 157.3×112 | Original raw 88564846. Cards: Transparência 307×140 #FFFFFF r18; Apoie 298×140 #EFF5F9 r18. Logo only. |
| `comum/logos/patrick-j-mcgovern-foundation.svg` | logos/card-… + apoie-patrick-j-mcgovern-foundation.png | 364:3035 / 364:2624 | SVG | vector, viewBox 234×59.9748 | 234×60 | Vector (both grids). |
| `comum/logos/raps.png` | logos/card-raps.png | 364:3021 | PNG | 267×188 RGBA | 127×90 | Original raw aece90b0. Cards: Transparência 307×140 #FFFFFF r18; Apoie 298×140 #EFF5F9 r18. Logo only. |
| `comum/logos/rd-saude.png` | logos/card-rd-saude.png | 364:2991 (CROP applied: y 62..204 of 500x281) | PNG | 499×142 RGBA | 206×58 | Original raw 8aad57c5. Cards: Transparência 307×140 #FFFFFF r18; Apoie 298×140 #EFF5F9 r18. Logo only. |
| `comum/logos/republica-org.png` | logos/card-republica-org.png | 364:3023 | PNG | 462×109 RGBA | 228×54 | Original raw 0ccf7855. Cards: Transparência 307×140 #FFFFFF r18; Apoie 298×140 #EFF5F9 r18. Logo only. |
| `comum/logos/roche.png` | logos/card-roche.png | 364:2993 | PNG | 500×260 RGBA | 128×66 | Original raw 8989649d. Cards: Transparência 307×140 #FFFFFF r18; Apoie 298×140 #EFF5F9 r18. Logo only. |
| `comum/logos/sanofi.png` | logos/card-sanofi.png | 364:3025 | PNG | 500×500 RGBA | 146×146 | Original raw 17b17bcd. Cards: Transparência 307×140 #FFFFFF r18; Apoie 298×140 #EFF5F9 r18. Logo only. |
| `comum/logos/turn-io.png` | logos/card-turn-io.png | 364:3027 | PNG | 500×141 RGBA | 131.2×37 | Original raw 887651db. Cards: Transparência 307×140 #FFFFFF r18; Apoie 298×140 #EFF5F9 r18. Logo only. |
| `comum/logos/umane.png` | logos/card-umane.png + logos/apoie-umane.png | 364:2995/364:2711 | PNG | 500×205 RGBA | 152×62 | Original raw ffe10c2c. Cards: Transparência 307×140 #FFFFFF r18; Apoie 298×140 #EFF5F9 r18. Logo only. |
| `comum/logos/vetor-brasil.png` | logos/card-vetor-brasil.png | 364:3029 | PNG | 225×225 RGBA | 173×173 | Original raw aba96d37. Cards: Transparência 307×140 #FFFFFF r18; Apoie 298×140 #EFF5F9 r18. Logo only. **Below 2x** (1.30x; this is the original upload). |
| `comum/logos/vital-strategies.png` | logos/card-vital-strategies.png | 364:3031 | PNG | 347×145 RGBA | 207×87 | Original raw fc0dc7ab. Cards: Transparência 307×140 #FFFFFF r18; Apoie 298×140 #EFF5F9 r18. Logo only. **Below 2x** (1.68x; this is the original upload). |
| `comum/logos/work-co.png` | logos/card-work-co.png | 364:3033 | PNG | 500×208 RGBA | 230×96 | Original raw fb075fc2. Cards: Transparência 307×140 #FFFFFF r18; Apoie 298×140 #EFF5F9 r18. Logo only. |
| `comum/marca-croata.png` | comum/marca-croata.png | 438:8400 | PNG | 1168×325 RGBA | 292×81 | Raw 3738×1039, downscaled to 4x. |
| `comum/pix-qr.svg` | (new) | 494:4551 | SVG | vector, viewBox 258×258 | 258×258 | Vectorized PIX QR from the "Card QR". A raster version, 494:4549 (784px), also exists. Check that it scans before going live. |
| `comum/pontos-1.svg` | comum/pontos-1.png | Home | SVG | vector, viewBox 1197×986.5 | 1197×986 |  |
| `comum/pontos-2.svg` | comum/pontos-2.png | Home | SVG | vector, viewBox 1197×971 | 1197×971 |  |
| `comum/portal-depoimento-ivanir.jpg` | comum/portal-depoimento-ivanir.jpg | Portal testimonial 2 (overlay 438:8369) | JPG | 3456×1516 | 1728×758 | Figma PNG export (keeps filters). **LOW-RES**: raw is 1536×1024, upscaled. |
| `comum/portal-depoimento-paula.jpg` | comum/portal-depoimento-paula.jpg | 438:8209 | JPG | 3456×1516 | 1728×758 | Raw crop, 2x. The gradient overlay 438:8210 is CSS. |
| `comum/portal-forma-laranja.svg` | comum/portal-forma-laranja.png | Portal | SVG | vector, viewBox 137×141.559 | 137×142 |  |
| `comum/portal-forma-verde.svg` | comum/portal-forma-verde.png | Portal | SVG | vector, viewBox 137×141.559 | 137×142 |  |
| `comum/portal-tag-1.svg` | comum/portal-tag-1.png | Portal | SVG | vector, viewBox 28×28 | 28×28 |  |
| `comum/portal-tag-2.svg` | comum/portal-tag-2.png | Portal | SVG | vector, viewBox 28×28 | 28×28 |  |
| `comum/portal-tag-3.svg` | comum/portal-tag-3.png | Portal | SVG | vector, viewBox 28×28 | 28×28 |  |
| `comum/premios-trilha.svg` | comum/premios-fundo.jpg (decor only) | 364:4083 (line) + 364:4084 (elements) | SVG | vector, viewBox 1408×869 | 1408×869 | **Origin (151,1301) in section 364:4017** (bg #114355). Position it absolutely there; the award circles are not included. The circles are 232×232 white; section-relative positions: P1 (509,1311), P2 (151,1548), P3 (433,1938), P4 (1013,1911), P5 (1327,1764), P6 (1113,1301). |
| `comum/premios/premio-1.png` | comum/premio-1.png | 364:4073 | PNG | 806×131 RGBA | 201×33 | Original raw with alpha. DoeBem (2419px raw, downscaled to 4x). |
| `comum/premios/premio-2.png` | comum/premio-2.png | 364:4075 | PNG | 500×105 RGBA | 200×42 | Original raw with alpha. Mulago (raw 500). |
| `comum/premios/premio-3.png` | comum/premio-3.png | 364:4079 | PNG | 737×351 RGBA | 184×88 | Original raw with alpha. WSA Winner 2025 (1028 raw, downscaled). |
| `comum/premios/premio-4.png` | comum/premio-4.png | 364:4093 | PNG | 600×600 RGBA | 150×150 | Original raw with alpha. MIT Solve "Solver 2025" (1080 raw, downscaled). |
| `comum/premios/premio-5.png` | comum/premio-5.png | 364:4077 | PNG | 500×150 RGBA | 195×59 | Original raw with alpha. 100x Impact (raw 500). |
| `comum/premios/premio-6.png` | comum/premio-6.png | 364:4081 | PNG | 600×600 RGBA | 150×150 | Original raw with alpha. Melhores ONGs 2025 (4096 raw, downscaled). |
| `comum/saude-acolhimentos.png` | comum/saude-acolhimentos.png | 364:4628 | PNG | 614×610 RGBA | 307×305 | Same as above. |
| `comum/saude-dado-poster.png` | (new) | 364:4613 | PNG | 1850×636 | 925×318 | No text, so it lives in comum. |
| `comum/saude-formacoes.png` | comum/saude-formacoes.png | 364:4633 | PNG | 604×610 RGBA | 302×305 | Masked cutout, 2x, inside a white box r20 517×611 (CSS). |
| `comum/saude-hero-forma-1.svg` | comum/saude-hero-formas.png (split) | Saúde hero | SVG | vector, viewBox 444×437 | ~440×440 | The old composite was split into 4 shapes. |
| `comum/saude-hero-forma-2.svg` | comum/saude-hero-formas.png (split) | Saúde hero | SVG | vector, viewBox 437×452 | ~440×440 | The old composite was split into 4 shapes. |
| `comum/saude-hero-forma-3.svg` | comum/saude-hero-formas.png (split) | Saúde hero | SVG | vector, viewBox 437×437 | ~440×440 | The old composite was split into 4 shapes. |
| `comum/saude-hero-forma-4.svg` | comum/saude-hero-formas.png (split) | Saúde hero | SVG | vector, viewBox 443.636×443.884 | ~440×440 | The old composite was split into 4 shapes. |
| `comum/saude-tutoria.png` | comum/saude-tutoria.png | 364:4622 | PNG | 614×610 RGBA | 307×305 | Same as above. |
| `comum/saude-video-capa.jpg` | comum/saude-video-capa.jpg | Saúde video cover | JPG | 3210×852 | 1605×426 | Figma PNG export (filters). Frame r18 is CSS. The play button is separate (icone-play.svg). Source ~2340px, a little under 2x. |
| `comum/selo-100x-impact.png` | comum/selos-rodape.png (split) | 364:3224 | PNG | 640×196 RGBA | 138×42 at (328,12) | Footer seals frame 364:3219, 639×144, on #114355. Each seal is exported on its own. PNG raw with alpha. |
| `comum/selo-doebem.svg` | comum/selos-rodape.png (split) | 364:3220 | SVG | vector, viewBox 131.886×21.3602 | 132×21 at (156,23) | Footer seals frame 364:3219, 639×144, on #114355. Each seal is exported on its own. Vector; the ancestor background was stripped. |
| `comum/selo-melhores-ongs-2025.png` | comum/selos-rodape.png (split) | 364:3312 | PNG | 244×244 RGBA | 61×61 at (578,83) | Footer seals frame 364:3219, 639×144, on #114355. Each seal is exported on its own. PNG raw with alpha. |
| `comum/selo-mulago.svg` | comum/selos-rodape.png (split) | 364:3248 | SVG | vector, viewBox 150×40 | 150×40 at (133,93) | Footer seals frame 364:3219, 639×144, on #114355. Each seal is exported on its own. Vector; the ancestor background was stripped. |
| `comum/selo-ngosource.svg` | comum/selos-rodape.png (split) | 364:3265 | SVG | vector, viewBox 114×54.0601 | 114×54 at (323,86) | Footer seals frame 364:3219, 639×144, on #114355. Each seal is exported on its own. Vector; the ancestor background was stripped. |
| `comum/selo-solver-2025.png` | comum/selos-rodape.png (split) | 364:3311 | PNG | 244×244 RGBA | 61×61 at (477,83) | Footer seals frame 364:3219, 639×144, on #114355. Each seal is exported on its own. PNG raw with alpha. |
| `comum/selo-wsa.svg` | comum/selos-rodape.png (split) | 364:3225 | SVG | vector, viewBox 133×66.5 | 133×67 at (506,0) | Footer seals frame 364:3219, 639×144, on #114355. Each seal is exported on its own. Vector; the ancestor background was stripped. |
| `comum/simbolo-azul-escuro.svg` | comum/simbolo-azul-escuro.png | Sobre timeline | SVG | vector, viewBox 196×98 | 196×98 | #2EA6BC (the old PNG had the navy background baked in). |
| `comum/simbolo-impulsogov.svg` | comum/simbolo-impulsogov.png | CTA final | SVG | vector, viewBox 104.998×56.2922 | 105×56 |  |
| `comum/sm-depoimento-1.jpg` | comum/sm-depoimento-1.jpg | 364:4637 | JPG | 3456×1890 | 1728×945 | Raw crop, 2x. |
| `comum/sm-depoimento-2.jpg` | comum/sm-depoimento-2.jpg | 364:4815 | JPG | 3456×1890 | 1728×945 | Raw crop, 2x. |
| `comum/sobre-hero.jpg` | comum/sobre-hero.jpg | 368:7421 | JPG | 1586×1152 | 793×576 | Raw crop, 2x. |
| `comum/sobre-vagas.jpg` | comum/sobre-vagas.jpg | 364:3678 | JPG | 1588×1372 | 794×686 | Raw crop, 2x; frame r18 is CSS. |
| `comum/time/alexsandro-santos.jpg` | comum/time/alexsandro-santos.jpg | 364:3691 | JPG | 264×270 | ~90×90 (clip r≈16.4) | 3x, composited on #EFF5F9, JPEG q90. src=661x674. |
| `comum/time/ana-paula-araujo.jpg` | comum/time/ana-paula-araujo.jpg | 364:3696 | JPG | 271×270 | ~90×90 (clip r≈16.4) | 3x, composited on #EFF5F9, JPEG q90. src=1617x1610. |
| `comum/time/ana-paula-sales.jpg` | comum/time/ana-paula-sales.jpg | 364:3701 | JPG | 271×270 | ~90×90 (clip r≈16.4) | 3x, composited on #EFF5F9, JPEG q90. src=835x831. |
| `comum/time/ari-cunha.jpg` | comum/time/ari-cunha.jpg | 364:3706 | JPG | 248×270 | ~90×90 (clip r≈16.4) | 3x, composited on #EFF5F9, JPEG q90. src=1589x1723. |
| `comum/time/beatriz-patricio.jpg` | comum/time/beatriz-patricio.jpg | 364:3711 | JPG | 271×270 | ~90×90 (clip r≈16.4) | 3x, composited on #EFF5F9, JPEG q90. src=568x566. |
| `comum/time/bruna-quintino.jpg` | comum/time/bruna-quintino.jpg | 364:3716 | JPG | 271×270 | ~90×90 (clip r≈16.4) | 3x, composited on #EFF5F9, JPEG q90. src=1572x1566. |
| `comum/time/carol-braga.jpg` | comum/time/carol-braga.jpg | 364:3721 | JPG | 271×270 | ~90×90 (clip r≈16.4) | 3x, composited on #EFF5F9, JPEG q90. src=506x504. |
| `comum/time/danilo-lopes.jpg` | comum/time/danilo-lopes.jpg | 364:3726 | JPG | 271×270 | ~90×90 (clip r≈16.4) | 3x, composited on #EFF5F9, JPEG q90. src=746x743. |
| `comum/time/denise-magalhaes.jpg` | comum/time/denise-magalhaes.jpg | 364:3731 | JPG | 271×270 | ~90×90 (clip r≈16.4) | 3x, composited on #EFF5F9, JPEG q90. src=634x631. |
| `comum/time/diego-silva.jpg` | comum/time/diego-silva.jpg | 364:3736 | JPG | 271×270 | ~90×90 (clip r≈16.4) | 3x, composited on #EFF5F9, JPEG q90. src=947x943. |
| `comum/time/elicelli-alves.jpg` | comum/time/elicelli-alves.jpg | 364:3741 | JPG | 271×270 | ~90×90 (clip r≈16.4) | 3x, composited on #EFF5F9, JPEG q90. src=1883x1875. |
| `comum/time/evelyn-bitencourt.jpg` | comum/time/evelyn-bitencourt.jpg | 364:3746 | JPG | 271×270 | ~90×90 (clip r≈16.4) | 3x, composited on #EFF5F9, JPEG q90. src=1823x1815. |
| `comum/time/fabio-santos.jpg` | comum/time/fabio-santos.jpg | 364:3751 | JPG | 268×270 | ~90×90 (clip r≈16.4) | 3x, composited on #EFF5F9, JPEG q90. src=766x770. |
| `comum/time/fernanda-soares.jpg` | comum/time/fernanda-soares.jpg | 364:3756 | JPG | 260×270 | ~90×90 (clip r≈16.4) | 3x, composited on #EFF5F9, JPEG q90. src=586x607. |
| `comum/time/gabriela-veiga.jpg` | comum/time/gabriela-veiga.jpg | 364:3761 | JPG | 264×270 | ~90×90 (clip r≈16.4) | 3x, composited on #EFF5F9, JPEG q90. src=589x601. |
| `comum/time/gabrielle-akemi.jpg` | comum/time/gabrielle-akemi.jpg | 364:3766 | JPG | 263×270 | ~90×90 (clip r≈16.4) | 3x, composited on #EFF5F9, JPEG q90. src=420x430. |
| `comum/time/gessika-cavalcante.jpg` | comum/time/gessika-cavalcante.jpg | 364:3771 | JPG | 268×270 | ~90×90 (clip r≈16.4) | 3x, composited on #EFF5F9, JPEG q90. src=632x637. |
| `comum/time/gloria-ribeiro.jpg` | comum/time/gloria-ribeiro.jpg | 364:3776 | JPG | 249×270 | ~90×90 (clip r≈16.4) | 3x, composited on #EFF5F9, JPEG q90. src=632x684. |
| `comum/time/helena-alves.jpg` | comum/time/helena-alves.jpg | 364:3781 | JPG | 249×270 | ~90×90 (clip r≈16.4) | 3x, composited on #EFF5F9, JPEG q90. src=589x637. |
| `comum/time/iara-batista.jpg` | comum/time/iara-batista.jpg | 364:3786 | JPG | 268×270 | ~90×90 (clip r≈16.4) | 3x, composited on #EFF5F9, JPEG q90. src=1716x1723. |
| `comum/time/isabela-dos-santos.jpg` | comum/time/isabela-dos-santos.jpg | 364:3791 | JPG | 266×270 | ~90×90 (clip r≈16.4) | 3x, composited on #EFF5F9, JPEG q90. src=575x583. |
| `comum/time/joao-cavalcante.jpg` | comum/time/joao-cavalcante.jpg | 364:3796 | JPG | 268×270 | ~90×90 (clip r≈16.4) | 3x, composited on #EFF5F9, JPEG q90. src=439x441. |
| `comum/time/joao-nascimento.jpg` | comum/time/joao-nascimento.jpg | 364:3801 | JPG | 267×270 | ~90×90 (clip r≈16.4) | 3x, composited on #EFF5F9, JPEG q90. src=472x476. |
| `comum/time/juliana-ramalho.jpg` | comum/time/juliana-ramalho.jpg | 364:3806 | JPG | 262×270 | ~90×90 (clip r≈16.4) | 3x, composited on #EFF5F9, JPEG q90. src=459x472. |
| `comum/time/krislaine-varela.jpg` | comum/time/krislaine-varela.jpg | 364:3811 | JPG | 264×270 | ~90×90 (clip r≈16.4) | 3x, composited on #EFF5F9, JPEG q90. src=2063x2107. |
| `comum/time/leticia-aparecida.jpg` | comum/time/leticia-aparecida.jpg | 364:3816 | JPG | 267×270 | ~90×90 (clip r≈16.4) | 3x, composited on #EFF5F9, JPEG q90. src=513x518. |
| `comum/time/lorrayne-magalhaes.jpg` | comum/time/lorrayne-magalhaes.jpg | 364:3821 | JPG | 269×270 | ~90×90 (clip r≈16.4) | 3x, composited on #EFF5F9, JPEG q90. src=1771x1777. |
| `comum/time/lucas-sena.jpg` | comum/time/lucas-sena.jpg | 364:3826 | JPG | 267×270 | ~90×90 (clip r≈16.4) | 3x, composited on #EFF5F9, JPEG q90. src=1764x1777. |
| `comum/time/ludmylla-reis.jpg` | comum/time/ludmylla-reis.jpg | 364:3831 | JPG | 250×270 | ~90×90 (clip r≈16.4) | 3x, composited on #EFF5F9, JPEG q90. src=481x518. |
| `comum/time/lumi-shine.jpg` | comum/time/lumi-shine.jpg | 364:3837 | JPG | 264×270 | ~90×90 (clip r≈16.4) | 3x, composited on #EFF5F9, JPEG q90. src=550x561. |
| `comum/time/mairla-protazio.jpg` | comum/time/mairla-protazio.jpg | 364:3842 | JPG | 268×270 | ~90×90 (clip r≈16.4) | 3x, composited on #EFF5F9, JPEG q90. src=1566x1573. |
| `comum/time/mariana-macedo.jpg` | comum/time/mariana-macedo.jpg | 364:3848 | JPG | 267×270 | ~90×90 (clip r≈16.4) | 3x, composited on #EFF5F9, JPEG q90. src=707x713. |
| `comum/time/marilia-mugnol.jpg` | comum/time/marilia-mugnol.jpg | 364:3853 | JPG | 257×270 | ~90×90 (clip r≈16.4) | 3x, composited on #EFF5F9, JPEG q90. src=563x591. |
| `comum/time/mauricio-itagaki.jpg` | comum/time/mauricio-itagaki.jpg | 364:3859 | JPG | 267×270 | ~90×90 (clip r≈16.4) | 3x, composited on #EFF5F9, JPEG q90. src=1764x1777. |
| `comum/time/mayara-matos.jpg` | comum/time/mayara-matos.jpg | 364:3864 | JPG | 264×270 | ~90×90 (clip r≈16.4) | 3x, composited on #EFF5F9, JPEG q90. src=441x450. |
| `comum/time/murilo-celli.jpg` | comum/time/murilo-celli.jpg | 364:3869 | JPG | 268×270 | ~90×90 (clip r≈16.4) | 3x, composited on #EFF5F9, JPEG q90. src=588x591. |
| `comum/time/nathalia-ribeiro.jpg` | comum/time/nathalia-ribeiro.jpg | 364:3874 | JPG | 267×270 | ~90×90 (clip r≈16.4) | 3x, composited on #EFF5F9, JPEG q90. src=1554x1566. |
| `comum/time/nina-palermo.jpg` | comum/time/nina-palermo.jpg | 364:3879 | JPG | 268×270 | ~90×90 (clip r≈16.4) | 3x, composited on #EFF5F9, JPEG q90. src=573x575. |
| `comum/time/odemar-dal-pizzol.jpg` | comum/time/odemar-dal-pizzol.jpg | 364:3884 | JPG | 264×270 | ~90×90 (clip r≈16.4) | 3x, composited on #EFF5F9, JPEG q90. src=420x428. |
| `comum/time/pedro-carvalho.jpg` | comum/time/pedro-carvalho.jpg | 364:3889 | JPG | 268×270 | ~90×90 (clip r≈16.4) | 3x, composited on #EFF5F9, JPEG q90. src=1520x1527. |
| `comum/time/rachel-bedatt.jpg` | comum/time/rachel-bedatt.jpg | 364:3894 | JPG | 268×270 | ~90×90 (clip r≈16.4) | 3x, composited on #EFF5F9, JPEG q90. src=596x598. |
| `comum/time/raphaela-ramos.jpg` | comum/time/raphaela-ramos.jpg | 364:3899 | JPG | 267×270 | ~90×90 (clip r≈16.4) | 3x, composited on #EFF5F9, JPEG q90. src=1710x1723. |
| `comum/time/richard-roberts.jpg` | comum/time/richard-roberts.jpg | 364:3904 | JPG | 268×270 | ~90×90 (clip r≈16.4) | 3x, composited on #EFF5F9, JPEG q90. src=2604x2615. |
| `comum/time/roberta-thompson.jpg` | comum/time/roberta-thompson.jpg | 364:3909 | JPG | 268×270 | ~90×90 (clip r≈16.4) | 3x, composited on #EFF5F9, JPEG q90. src=542x544. |
| `comum/time/samara-izidoro.jpg` | comum/time/samara-izidoro.jpg | 364:3914 | JPG | 264×270 | ~90×90 (clip r≈16.4) | 3x, composited on #EFF5F9, JPEG q90. src=1228x1254. |
| `comum/time/taina-santana.jpg` | comum/time/taina-santana.jpg | 364:3919 | JPG | 268×270 | ~90×90 (clip r≈16.4) | 3x, composited on #EFF5F9, JPEG q90. src=642x644. |
| `comum/time/walter-damaceno.jpg` | comum/time/walter-damaceno.jpg | 364:3924 | JPG | 264×270 | ~90×90 (clip r≈16.4) | 3x, composited on #EFF5F9, JPEG q90. src=523x534. |
| `comum/time/yan-cantuaria.jpg` | comum/time/yan-cantuaria.jpg | 364:3929 | JPG | 268×270 | ~90×90 (clip r≈16.4) | 3x, composited on #EFF5F9, JPEG q90. src=532x534. |
| `comum/transparencia-hero-circulo.svg` | comum/transparencia-hero.png (split) | 364:3145 | SVG | vector, viewBox 301.593×301.593 | 302×302 | #90D4DA, at (1366.4,198.2). |
| `comum/transparencia-hero-forma-d.svg` | comum/transparencia-hero.png (split) | 364:3144 | SVG | vector, viewBox 297.256×297.422 | 297×297 | At (1047.7,387.7). |
| `comum/transparencia-hero-foto-1.png` | comum/transparencia-hero.png (split) | 364:3146 | PNG | 604×604 RGBA | 302×302 | Masked, 2x, at (1047.7,57) in hero 364:3141. |
| `comum/transparencia-hero-foto-2.png` | comum/transparencia-hero.png (split) | 364:3150 | PNG | 604×604 RGBA | 302×302 | At (1366.8,536.8). |
| `comum/transparencia-relatorios-poster.png` | (new) | 438:10697 | PNG | 1740×2276 | 870×1138 | Cropped (0,0,1740,2276) to match the video. No text. |
| `comum/valor-crescemos.svg` | comum/valor-crescemos.png | Sobre values | SVG | vector, viewBox 140×140 | 140×140 |  |
| `comum/valor-cuidamos.svg` | comum/valor-cuidamos.png | Sobre values | SVG | vector, viewBox 140×140 | 140×140 |  |
| `comum/valor-impactamos.svg` | comum/valor-impactamos.png | Sobre values | SVG | vector, viewBox 139.278×139.356 | 140×140 |  |
| `comum/valor-inovamos.svg` | comum/valor-inovamos.png | Sobre values | SVG | vector, viewBox 138.571×140 | 140×140 |  |
| `en/home-abertura-poster.png` | (new) | EN frame equivalent | PNG | 1868×1698 | 934×850 | EN text. |
| `en/home-apoie-poster.png` | (new) | EN frame equivalent | PNG | 1852×1452 | 926×726 | EN text. Cropped to the video width (1852). |
| `en/home-mensagem-poster.png` | (new) | EN frame equivalent | PNG | 2000×1754 | 1000×878 | EN text. |
| `en/home-portal-poster.png` | (new) | EN frame equivalent | PNG | 2340×1936 | 1170×968 | EN text. Padded to the video box: white 2340×1936 with the render pasted at y=44 (the video is 22px taller at the top). |
| `en/portal-abertura-poster.png` | (new) | EN frame equivalent | PNG | 3456×1102 | 1728×552 | EN text. |
| `en/portal-gestao-poster.png` | (new) | 494:9149 | PNG | 2220×1104 | 1110×552 | EN text. |
| `en/portal-listas-nominais-poster.png` | (new) | 494:8984 | PNG | 1584×1152 | 792×576 | EN text. |
| `en/portal-mensagem-poster.png` | (new) | 494:9080 | PNG | 1584×1152 | 792×576 | EN text. |
| `pt/home-abertura-poster.png` | (new) | 422:5630 | PNG | 1868×1698 | 934×850 | 2x render of the final composed state (not video frame 0). |
| `pt/home-apoie-poster.png` | (new) | 422:3807 | PNG | 1852×1452 | 926×726 | 2x render of the final composed state (not video frame 0). Cropped to the video width (1852). |
| `pt/home-mensagem-poster.png` | (new) | 422:3724 | PNG | 2000×1754 | 1000×878 | 2x render of the final composed state (not video frame 0). |
| `pt/home-portal-poster.png` | (new) | 422:6870 | PNG | 2340×1936 | 1170×968 | 2x render of the final composed state (not video frame 0). Padded to the video box: white 2340×1936 with the render pasted at y=44 (the video is 22px taller at the top). |
| `pt/portal-abertura-poster.png` | (new) | 438:7599 | PNG | 3456×1102 | 1728×552 | 2x render of the final composed state (not video frame 0). |
| `pt/portal-gestao-poster.png` | (new) | 438:8501 | PNG | 2220×1104 | 1110×552 | 2x render of the final composed state (not video frame 0). |
| `pt/portal-listas-nominais-poster.png` | (new) | 438:8152 | PNG | 1584×1152 | 792×576 | 2x render of the final composed state (not video frame 0). |
| `pt/portal-mensagem-poster.png` | (new) | 438:8337 | PNG | 1584×1152 | 792×576 | 2x render of the final composed state (not video frame 0). |

## Layering of split composites

- **home-vida-salva**: card #114355 r24 → `home-vida-salva-forma.svg` → `home-vida-salva-foto.png` (+0.2,+0.4). The text is HTML.
- **home-atendimento**: card #114355 r24 → `home-atendimento-forma.svg` → `home-atendimento-foto.png` (−0.4,0).
- **home-transparencia** (group 364:3328): box #EFF5F9 r20 → `home-transparencia-forma.svg` (0,63) → `home-transparencia-foto.png` → `home-transparencia-simbolo.svg` (313,274).
- **home-desafio**: `home-desafio.png` (alpha) → HTML box "170 milhões" (#114355 r18 320×244 at 135,355).
- **transparencia-hero** (hero 364:3141): `transparencia-hero-circulo.svg` (1366.4,198.2), `transparencia-hero-foto-1.png` (1047.7,57), `transparencia-hero-forma-d.svg` (1047.7,387.7), `transparencia-hero-foto-2.png` (1366.8,536.8).
- **apoie-hero**: bg #EFF5F9 → `apoie-hero-forma.svg` (996,187) → `apoie-hero-lidia.png` (718,161).
- **apoie-faixa** (section 364:6773, bg #2EA6BC): forma-1 (60,611), foto-1 (332,608), forma-2 (606,611) + simbolo (661,701), foto-2 (879,611), forma-3 (1152,611), foto-3 (1424,611).
- **saude boxes**: white box r20 517×611 → photo cutout; the text is HTML.
- **sobre prêmios**: section #114355 → `premios-trilha.svg` at **(151,1301)** → six white circles 232×232 (CSS) holding `premios/premio-N.png`.
- **footer seals** (frame 364:3219, 639×144): seven separate files, positions given in the table.
- **saude video / apoie lídia**: `icone-play.svg` is overlaid by CSS (but it is baked into Lídia, see Problems).

## EN differs from PT

- All Home and Portal video posters have text, so they exist in `pt/` and `en/`: home-abertura, home-portal, home-apoie, home-mensagem, portal-abertura, portal-gestao, portal-listas-nominais, portal-mensagem. I compared portal-mensagem, portal-gestao and portal-listas-nominais pixel by pixel, and all three differ.
- `saude-dado-poster.png` and `transparencia-relatorios-poster.png` have no text, so they are in `comum/`.
- Every other image is shared (`comum/`).

## Problems

1. **Lídia photo (`apoie-hero-lidia.png`)**: the play icon is baked into the uploaded screenshot (raw 9c5623a5, 1488×842). There is no clean original in Figma, so do not overlay another play icon. It is also slightly under 2x (~1373 source px for 1798).
2. **LOW-RES** (the source has fewer pixels than the output):
   - conselho-paulo (344px source), conselho-marcia (123), conselho-moises (316), conselho-luana (540), all for a 756px output.
   - portal-depoimento-ivanir (raw 1536×1024 → 3456).
   - cta-municipio (raw 832×1032).
   - Mild: saude-video-capa (~2340 for 3210), apoie-sessao6-fundo-3 (2349 for 3456), apoie-hero-lidia.
3. **Logos below 2x** (the originals are small): arapyau 1.44x, vetor-brasil 1.30x, vital-strategies 1.68x, clp 1.87x, insper 1.92x.
4. **Figma GRID bug**: node-level exports of children of the Home grid "Grid - Sessão 2" (364:3463) come out laid out wrongly. The Home section-3 parts were extracted from the section-level SVG (364:3461).
5. **SVG exports drop image filters** (exposure/contrast/saturation/temperature). Filtered photos came from Figma PNG exports instead. In cta-*, a colour transform fitted to the export filled the removed button area (error ≈1/255). Giovanni's +0.07 saturation was approximated.
6. **Hidden duplicate image fills**: many rects have a hidden image fill under the visible one (team, conselho, diretoria, CTAs, brasão…). I always used the visible fill. Watch for this when re-exporting.
7. **home-portal poster padded** by 44px (2x) of white at the top so it matches the video box. **home-apoie poster** was cropped to the video width.
8. **Six team photos** (Ari, Danilo, Diego, Fábio, Maurício, Odemar) show a thin bg-coloured strip at the top. This matches Figma, where the photo does not fill the clip.
9. Posters show the final composed state of each animation, not video frame 0.
10. `icone-play.svg` uses `backdrop-filter` inside a foreignObject. The blur only works if the SVG is inlined, so otherwise reproduce the glass effect in CSS.
11. J&J and Co-Impact appear as a vector in Apoie and as a raster in Transparência. Both versions are provided.
12. The OG image was skipped (as instructed).
