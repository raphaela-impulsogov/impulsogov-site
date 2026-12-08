/* Configurações gerais do site. */

/** Endereço final do site (usado no sitemap, nas tags de compartilhamento e no hreflang).
 *  O time de tecnologia ajusta quando o domínio estiver definido. */
export const URL_DO_SITE = 'https://www.impulsogov.org';

/** NÃO INDEXAR NO GOOGLE.
 *  false = o site pede ao Google para NÃO aparecer nas buscas (situação atual, até o lançamento).
 *  true  = o site pode aparecer no Google. Só mude com autorização da Comunicação.
 *  Também pode ser ligado sem mexer no código, com a variável de ambiente SITE_INDEXAVEL=true. */
export const SITE_INDEXAVEL: boolean =
  (typeof process !== 'undefined' && process.env?.SITE_INDEXAVEL === 'true') || false;
