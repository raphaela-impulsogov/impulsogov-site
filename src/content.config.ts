/* Formato esperado de cada arquivo de conteúdo (src/content/pt e src/content/en).
 * Se um arquivo de conteúdo tiver um campo faltando ou com nome errado,
 * o comando "npm run build" avisa exatamente onde está o problema. */
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/** Botão ou link: texto + destino. Sem destino = pendente (amarelo). */
export const botao = z.object({
  texto: z.string(),
  link: z.string().nullish(),
});

/** Imagem: nome do arquivo em src/assets/imagens (ex.: "comum/home-desafio") + descrição para quem não enxerga.
 *  Deixe "descricao" vazio ("") só para imagens puramente decorativas. */
export const imagem = z.object({
  arquivo: z.string(),
  descricao: z.string(),
});

/** Título e descrição que aparecem no Google e no compartilhamento. */
export const seo = z.object({
  titulo: z.string(),
  descricao: z.string(),
  imagem_compartilhamento: z.string().optional(),
});

const pastaPorIdioma = (arquivo: string) =>
  glob({ base: './src/content', pattern: `{pt,en}/${arquivo}.yaml` });

const comum = defineCollection({
  loader: pastaPorIdioma('comum'),
  schema: z.object({
    nome_do_site: z.string(),
    faixa_topo: z.object({ destaque: z.string(), texto: z.string(), link: z.string().nullish() }),
    menu: z.object({
      solucoes: z.string(),
      portal: z.string(),
      saude_mental: z.string(),
      sobre: z.string(),
      apoie: z.string(),
      transparencia: z.string(),
      contato: z.string(),
      rotulo: z.string(),
      abrir_menu: z.string(),
      inicio: z.string(),
    }),
    idioma: z.object({ este: z.string(), outro: z.string(), rotulo: z.string() }),
    acessibilidade: z.object({
      pular_conteudo: z.string(),
      pausar_animacao: z.string(),
      tocar_animacao: z.string(),
      pendente: z.string(),
    }),
    rodape: z.object({
      sobre: z.string(),
      colunas: z.array(
        z.object({
          titulo: z.string(),
          link: z.string().nullish(),
          id: z.string().optional(),
          itens: z.array(botao),
        }),
      ),
      redes_titulo: z.string(),
      redes: z.array(z.object({ nome: z.string(), icone: z.enum(['youtube', 'linkedin', 'instagram']), link: z.string().nullish() })),
      frase: z.string(),
      selos: z.array(imagem),
      direitos: z.string(),
      legais: z.array(botao),
    }),
    cta_final: z.object({
      titulo_destaque: z.string(),
      titulo: z.string(),
      texto: z.string(),
      municipio: botao.extend({ imagem }),
      apoiador: botao.extend({ imagem }),
    }),
    pagina_404: z.object({ seo, titulo: z.string(), texto: z.string(), botao }),
  }),
});

const animacao = z.object({ descricao: z.string() });
const pessoa = z.object({ nome: z.string(), descricao: z.string(), foto: imagem.optional() });

const home = defineCollection({
  loader: pastaPorIdioma('home'),
  schema: z.object({
    seo,
    hero: z.object({
      titulo: z.string(),
      texto: z.string(),
      numeros: z.array(z.object({ valor: z.string(), legenda: z.string() })),
      animacao,
    }),
    desafio: z.object({
      imagem,
      numero: z.string(),
      numero_legenda: z.string(),
      etiqueta: z.string(),
      titulo: z.string(),
      texto: z.string(),
    }),
    transformamos: z.object({
      titulo: z.string(),
      gestores: z.object({ etiqueta: z.string(), titulo: z.string(), texto: z.string() }),
      destaques: z.array(z.object({ imagem, texto: z.string() })),
      sus: z.object({ etiqueta: z.string(), titulo: z.string(), texto: z.string() }),
    }),
    portal: z.object({ marca: z.string(), titulo: z.string(), texto: z.string(), botao, animacao }),
    apoie: z.object({ titulo: z.string(), texto: z.string(), botao, animacao }),
    mensagem: z.object({ titulo: z.string(), texto: z.string(), botao, animacao }),
    saude_mental: z.object({
      imagem,
      etiqueta: z.string(),
      titulo: z.string(),
      texto: z.string(),
      botao,
      citacao: z.string(),
      autor: pessoa,
    }),
    parceiros: z.object({ titulo: z.string(), botao, logos: z.array(imagem) }),
    transparencia: z.object({ titulo: z.string(), botao, imagem }),
  }),
});

const caso = z.object({
  etiqueta: z.string(),
  titulo: z.string(),
  texto: z.string(),
  indicadores: z.array(z.object({ valor: z.string(), texto: z.string() })).length(3),
  marca: imagem,
});
const depoimentoPortal = z.object({
  etiqueta: z.string(),
  foto: imagem,
  citacao: z.string(),
  autor: z.object({ nome: z.string(), descricao: z.string() }),
  resumo: z.string(),
});
const recurso = z.object({
  etiqueta: z.string(),
  titulo: z.string(),
  texto: z.string(),
  botao,
  animacao,
  caso,
  depoimento: depoimentoPortal,
});

const portal = defineCollection({
  loader: pastaPorIdioma('portal-impulso'),
  schema: z.object({
    seo,
    hero: z.object({ marca: z.string(), titulo: z.string(), texto: z.string(), animacao }),
    cuidado_ativo: recurso,
    mensagem: recurso,
    gestao: z.object({ titulo: z.string(), itens: z.array(z.string()).length(3), animacao }),
  }),
});

const depoimentoFoto = z.object({
  etiqueta: z.string(),
  foto: imagem,
  citacao: z.string(),
  texto: z.string(),
});

const saudeMental = defineCollection({
  loader: pastaPorIdioma('saude-mental'),
  schema: z.object({
    seo,
    hero: z.object({
      marca: z.string(),
      titulo: z.string(),
      texto: z.string(),
      botao,
      dado: z.object({ numero: z.string(), legenda: z.string() }),
      animacao,
    }),
    video: z.object({
      titulo: z.string(),
      texto: z.string(),
      capa: imagem,
      link: z.string().nullish(),
      nota_pendente: z.string().optional(),
    }),
    como_funciona: z.object({
      etiqueta: z.string(),
      titulo: z.string(),
      caixas: z.array(z.object({ imagem, texto: z.string() })).length(3),
    }),
    depoimentos: z.array(depoimentoFoto).length(2),
  }),
});

const pessoaCard = z.object({ nome: z.string(), cargo: z.string(), foto: imagem, linkedin: z.string().nullish() });

const sobreNos = defineCollection({
  loader: pastaPorIdioma('sobre-nos'),
  schema: z.object({
    seo,
    hero: z.object({ titulo: z.string(), texto: z.string(), botoes: z.array(botao).length(2), imagem }),
    historia: z.object({
      titulo: z.string(),
      anos: z.array(z.object({ ano: z.string(), texto: z.string() })).length(8),
    }),
    premios: z.object({ etiqueta: z.string(), titulo: z.string(), texto: z.string(), selos: z.array(imagem) }),
    valores: z.object({
      etiqueta: z.string(),
      titulo: z.string(),
      itens: z.array(z.object({ titulo: z.string(), texto: z.string() })).length(4),
    }),
    conselho: z.object({ etiqueta: z.string(), titulo: z.string(), pessoas: z.array(pessoaCard) }),
    time: z.object({
      etiqueta: z.string(),
      titulo: z.string(),
      texto: z.string(),
      diretoria_titulo: z.string(),
      diretoria: z.array(pessoaCard),
      time_titulo: z.string(),
      membros: z.array(z.object({ nome: z.string(), cargo: z.string(), foto: z.string() })),
      linkedin_rotulo: z.string(),
    }),
    vagas: z.object({ titulo: z.string(), texto: z.string(), botao, imagem }),
  }),
});

const apoie = defineCollection({
  loader: pastaPorIdioma('apoie'),
  schema: z.object({
    seo,
    hero: z.object({
      titulo: z.string(),
      texto: z.string(),
      video_capa: imagem,
      video_link: z.string().nullish(),
      nota_pendente: z.string().optional(),
    }),
    numeros: z.object({ imagem, titulo: z.string(), textos: z.array(z.string()), botao }),
    seja_apoiador: z.object({ titulo: z.string(), texto: z.string(), botao, imagem }),
    parceiros: z.object({ etiqueta: z.string(), logos: z.array(imagem) }),
    depoimentos: z.object({
      etiqueta: z.string(),
      anterior: z.string(),
      proximo: z.string(),
      itens: z.array(z.object({ texto: z.string(), nome: z.string(), cargo: z.string(), logo: imagem.optional() })),
    }),
    parceria: z.object({ imagem, titulo: z.string(), texto: z.string(), botao }),
    doacao: z.object({
      titulo: z.string(),
      valores: z.array(z.object({ valor: z.string().nullish(), texto: z.string() })),
      valor_pendente: z.string(),
      pix: z.object({
        instrucao: z.string(),
        ou: z.string(),
        botao: z.string(),
        copiado: z.string(),
        sem_codigo: z.string(),
        qr_pendente: z.string(),
        qr_descricao: z.string(),
        /* Código Pix "copia e cola". Só muda com pedido explícito, conferido com a diretoria. */
        codigo: z.string().nullish(),
      }),
    }),
  }),
});

const transparencia = defineCollection({
  loader: pastaPorIdioma('transparencia'),
  schema: z.object({
    seo,
    hero: z.object({ titulo: z.string(), texto: z.string(), imagem }),
    relatorios: z.object({
      titulo: z.string(),
      texto: z.string(),
      animacao,
      atual: z.object({ titulo: z.string(), botao }),
      anteriores: z.array(z.object({ titulo: z.string(), links: z.array(botao) })),
    }),
    documentos: z.object({
      etiqueta: z.string(),
      ver_por_ano: z.string(),
      fechar: z.string(),
      baixar: z.string(),
      itens: z.array(
        z.object({
          titulo: z.string(),
          /* documento único: link do arquivo (vazio = pendente) */
          link: z.string().nullish(),
          /* documento com vários anos: lista de anos (aberta ou fechada ao carregar) */
          anos: z.array(botao).optional(),
          anos_abertos: z.boolean().optional(),
          nota_pendente: z.string().optional(),
        }),
      ),
    }),
    apoiadores: z.object({ etiqueta: z.string(), titulo: z.string(), logos: z.array(imagem) }),
  }),
});

export const collections = { comum, home, portal, 'saude-mental': saudeMental, 'sobre-nos': sobreNos, apoie, transparencia };
