/**
 * Articles that live in the code instead of the database (lib/blog-static.ts). They render
 * at /{lang}/blog/{slug} like any article and are in the sitemap, but the control panel and
 * the blog lists (index, categories, authors, RSS) never show them.
 * Kept separate from the article text so the middleware stays small.
 */
export const STATIC_POST_SLUGS: Record<string, Record<string, string>> = {
  'studio-enquiries': {
    en: 'interior-design-client-enquiries',
    de: 'kundenanfragen-interior-design',
    es: 'consultas-de-clientes-interiorismo',
    tr: 'ic-tasarim-musteri-talepleri',
  },
};

/** "en/interior-design-client-enquiries", … for the middleware's live-article check. */
export const STATIC_POST_PATHS = new Set(Object.values(STATIC_POST_SLUGS).flatMap((bySlug) => Object.entries(bySlug).map(([l, s]) => `${l}/${s}`)));
