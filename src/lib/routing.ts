import type { HydratedArticle, SectionSlug } from '../types/editorial';
import { SECTION_BY_SLUG, SECTIONS } from './sections';

export type RouteMatch =
  | { kind: 'section'; slug: SectionSlug }
  | { kind: 'article'; slug: string }
  | { kind: 'authors' }
  | { kind: 'editorial-standards' }
  | { kind: 'corrections' }
  | { kind: 'privacy' }
  | { kind: 'not-found'; path: string };

export interface PageMeta {
  title: string;
  description: string;
  canonicalPath: string;
  canonicalUrl: string;
  ogType: 'website' | 'article';
  ogImage?: string;
  articlePublishedTime?: string;
  articleModifiedTime?: string;
  jsonLd: Record<string, unknown>;
}

const STATIC_SITEMAP_PATHS: readonly string[] = [
  ...SECTIONS.map((s) => s.path),
  '/authors',
  '/editorial-standards',
  '/corrections',
  '/privacy',
];

function escapeXml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

function normalizePathname(raw: string): string {
  const pathOnly = raw.split('?')[0]?.split('#')[0] ?? '/';
  if (pathOnly.length > 1 && pathOnly.endsWith('/')) {
    return pathOnly.slice(0, -1);
  }
  return pathOnly || '/';
}

export function parseRoute(rawPathname: string): RouteMatch {
  const pathname = normalizePathname(rawPathname);

  if (pathname === '/') {
    return { kind: 'section', slug: 'home' };
  }

  for (const section of SECTIONS) {
    if (section.slug !== 'home' && pathname === section.path) {
      return { kind: 'section', slug: section.slug };
    }
  }

  if (pathname === '/authors') {
    return { kind: 'authors' };
  }
  if (pathname === '/editorial-standards') {
    return { kind: 'editorial-standards' };
  }
  if (pathname === '/corrections') {
    return { kind: 'corrections' };
  }
  if (pathname === '/privacy') {
    return { kind: 'privacy' };
  }

  if (pathname.startsWith('/article/')) {
    const slug = pathname.slice('/article/'.length).trim();
    if (slug.length > 0 && !slug.includes('/')) {
      return { kind: 'article', slug };
    }
  }

  return { kind: 'not-found', path: pathname };
}

export function getRouteMeta(
  route: RouteMatch,
  origin: string,
  article?: HydratedArticle
): PageMeta {
  const safeOrigin = origin.replace(/\/$/, '');

  if (route.kind === 'section') {
    const section = SECTION_BY_SLUG[route.slug];
    const canonicalUrl = `${safeOrigin}${section.path}`;
    const schemaType =
      route.slug === 'home'
        ? 'WebSite'
        : route.slug === 'about'
          ? 'AboutPage'
          : 'CollectionPage';

    return {
      title: section.metaTitle,
      description: section.metaDescription,
      canonicalPath: section.path,
      canonicalUrl,
      ogType: 'website',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': schemaType,
        name: section.metaTitle,
        description: section.metaDescription,
        url: canonicalUrl,
        publisher: {
          '@type': 'Organization',
          name: 'Formulary',
        },
      },
    };
  }

  if (route.kind === 'article' && article) {
    const canonicalPath = `/article/${article.slug}`;
    const canonicalUrl = `${safeOrigin}${canonicalPath}`;
    const category = SECTION_BY_SLUG[article.category];
    const absoluteImage = article.heroImage
      ? article.heroImage.src.startsWith('/')
        ? `${safeOrigin}${article.heroImage.src}`
        : article.heroImage.src
      : undefined;

    const jsonLd: Record<string, unknown> = {
      '@context': 'https://schema.org',
      '@type': 'NewsArticle',
      headline: article.title,
      description: article.dek,
      articleSection: category.label,
      datePublished: article.publishedAt,
      dateModified: article.updatedAt ?? article.publishedAt,
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': canonicalUrl,
      },
      author: {
        '@type': 'Person',
        name: article.author.name,
        jobTitle: article.author.role,
      },
      publisher: {
        '@type': 'Organization',
        name: 'Formulary',
      },
    };

    if (absoluteImage) {
      jsonLd.image = [absoluteImage];
    }

    return {
      title: `${article.title} – Formulary`,
      description: article.dek,
      canonicalPath,
      canonicalUrl,
      ogType: 'article',
      ogImage: absoluteImage,
      articlePublishedTime: article.publishedAt,
      articleModifiedTime: article.updatedAt ?? article.publishedAt,
      jsonLd,
    };
  }

  if (route.kind === 'authors') {
    const canonicalUrl = `${safeOrigin}/authors`;
    return {
      title: 'Authors & Contributors – Formulary',
      description:
        'Published contributor profiles, verified qualifications, disclosures, and external links for Formulary.',
      canonicalPath: '/authors',
      canonicalUrl,
      ogType: 'website',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: 'Authors & Contributors',
        url: canonicalUrl,
      },
    };
  }

  if (route.kind === 'editorial-standards') {
    const canonicalUrl = `${safeOrigin}/editorial-standards`;
    return {
      title: 'Editorial Standards – Formulary',
      description:
        'Source verification standards, separation of news, opinion, research summaries, and interviews, and medical disclaimers.',
      canonicalPath: '/editorial-standards',
      canonicalUrl,
      ogType: 'website',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: 'Editorial Standards',
        url: canonicalUrl,
      },
    };
  }

  if (route.kind === 'corrections') {
    const canonicalUrl = `${safeOrigin}/corrections`;
    return {
      title: 'Corrections Log & Policy – Formulary',
      description:
        'Chronological log of factual corrections, clarifications, updates, and retractions linked to published Formulary articles.',
      canonicalPath: '/corrections',
      canonicalUrl,
      ogType: 'website',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: 'Corrections Log & Policy',
        url: canonicalUrl,
      },
    };
  }

  if (route.kind === 'privacy') {
    const canonicalUrl = `${safeOrigin}/privacy`;
    return {
      title: 'Privacy Notice – Formulary',
      description: 'Data collection, cookie, newsletter, and privacy practices for Formulary readers.',
      canonicalPath: '/privacy',
      canonicalUrl,
      ogType: 'website',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: 'Privacy Notice',
        url: canonicalUrl,
      },
    };
  }

  const fallbackPath = route.kind === 'article' ? `/article/${route.slug}` : route.path;
  return {
    title: 'Page Not Found – Formulary',
    description: 'The requested page or article could not be found on Formulary.',
    canonicalPath: fallbackPath,
    canonicalUrl: `${safeOrigin}${fallbackPath}`,
    ogType: 'website',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: 'Page Not Found',
    },
  };
}

export function generateSitemapXml(
  publishedArticles: readonly HydratedArticle[],
  baseUrl = ''
): string {
  const origin = baseUrl.trim().replace(/\/$/, '');
  const lines: string[] = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ];

  for (const path of STATIC_SITEMAP_PATHS) {
    lines.push(`  <url><loc>${escapeXml(`${origin}${path}`)}</loc></url>`);
  }

  for (const article of publishedArticles) {
    const loc = escapeXml(`${origin}/article/${article.slug}`);
    const rawLastMod = article.updatedAt ?? article.publishedAt;
    const lastMod = rawLastMod.slice(0, 10);
    lines.push(`  <url><loc>${loc}</loc><lastmod>${escapeXml(lastMod)}</lastmod></url>`);
  }

  lines.push('</urlset>');
  return `${lines.join('\n')}\n`;
}
