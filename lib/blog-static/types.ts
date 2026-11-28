/** One language of an article that lives in the code (lib/blog-static/index.ts). */
export type StaticTranslation = {
  title: string;
  seoTitle: string;
  seoDescription: string;
  excerpt: string;
  coverAlt: string;
  takeaways: string[];
  faq: { q: string; a: string }[];
  html: string;
};
