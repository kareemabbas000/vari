import type { Locale } from '@/lib/i18n/config';
import type { Post } from '@/lib/blog';
import { textOf } from '@/lib/blog-html';
import { STATIC_POST_SLUGS } from '@/lib/blog-static-slugs';
import type { StaticTranslation } from './types';
import enquiriesEn from './studio-enquiries.en';
import enquiriesDe from './studio-enquiries.de';
import enquiriesEs from './studio-enquiries.es';
import enquiriesTr from './studio-enquiries.tr';

/**
 * Articles kept in the code, not in the database: rendered at /{lang}/blog/{slug} by the
 * normal article page, listed in the sitemap and robots-visible, but never shown in the
 * control panel or the blog lists (index, categories, authors, RSS read the database only).
 * Other articles point to them through the "Further reading" link on the article page.
 */
type StaticPost = {
  id: string;
  publishedAt: string;
  updatedAt: string;
  cover: string;
  category: { slug: string; name: Record<string, string> };
  authorSlug: string;
  translations: Record<string, StaticTranslation>;
};

const POSTS: StaticPost[] = [
  {
    id: 'studio-enquiries',
    publishedAt: '2026-11-28T09:00:00.000Z',
    updatedAt: '2026-11-28T09:00:00.000Z',
    cover: 'b80319_38e047f479004fd49b14f24cf20a3f8a~mv2.png',
    category: { slug: 'guides', name: { en: 'Guides', de: 'Ratgeber', es: 'Guías', tr: 'Rehberler' } },
    authorSlug: 'vari-studio',
    translations: { en: enquiriesEn, de: enquiriesDe, es: enquiriesEs, tr: enquiriesTr },
  },
];

const slugsOf = (p: StaticPost) => STATIC_POST_SLUGS[p.id] ?? {};

/** The article (without its author) for /{locale}/blog/{slug}, or null. */
export function getStaticPost(locale: Locale, slug: string): (Omit<Post, 'author'> & { authorSlug: string }) | null {
  for (const p of POSTS) {
    const slugs = slugsOf(p);
    const t = p.translations[locale];
    if (!t || slugs[locale] !== slug) continue;
    return {
      id: `static-${p.id}`,
      slug,
      title: t.title,
      excerpt: t.excerpt,
      words: textOf(t.html).split(' ').length,
      publishedAt: p.publishedAt,
      updatedAt: p.updatedAt,
      cover: p.cover,
      coverAlt: t.coverAlt,
      featured: false,
      category: { slug: p.category.slug, slugRaw: p.category.slug, name: p.category.name[locale] ?? p.category.name.en, description: '' },
      html: t.html,
      takeaways: t.takeaways,
      seoTitle: t.seoTitle,
      seoDescription: t.seoDescription,
      faq: t.faq,
      tags: [],
      translations: Object.fromEntries(Object.keys(p.translations).filter((l) => slugs[l]).map((l) => [l, slugs[l]])) as Post['translations'],
      authorSlug: p.authorSlug,
    };
  }
  return null;
}

/** Every language of every code article (sitemap, prebuilt pages). */
export function getStaticPostSlugs(): { id: string; locale: Locale; slug: string; updatedAt: string }[] {
  return POSTS.flatMap((p) => Object.keys(p.translations).filter((l) => slugsOf(p)[l]).map((l) => ({ id: `static-${p.id}`, locale: l as Locale, slug: slugsOf(p)[l], updatedAt: p.updatedAt })));
}

/** "Further reading" links shown under database articles: title and address per language. */
export function getStaticReading(locale: Locale): { slug: string; title: string; excerpt: string }[] {
  return POSTS.filter((p) => p.translations[locale] && slugsOf(p)[locale]).map((p) => ({ slug: slugsOf(p)[locale], title: p.translations[locale].title, excerpt: p.translations[locale].excerpt }));
}

/** Heading of the "Further reading" link, per language (English for any other). */
export const FURTHER_READING: Record<string, string> = { en: 'Further reading', de: 'Weiterlesen', es: 'Lectura recomendada', tr: 'Önerilen okuma' };
