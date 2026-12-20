import type {
  ArticleRecord,
  AuthorLink,
  AuthorProfile,
  CategoryDefinition,
  ContentSectionSlug,
  ContentType,
  CorrectionNote,
  HeroImage,
  HydratedArticle,
  PublicationStatus,
  ReferenceRecord,
  SectionSlug,
  ValidationIssue,
} from '../types/editorial';
import { VALID_CATEGORY_SLUGS } from './sections';

const VALID_CONTENT_TYPES = new Set<ContentType>([
  'news',
  'opinion',
  'research-summary',
  'interview',
]);
const VALID_STATUSES = new Set<PublicationStatus>(['draft', 'in_review', 'published']);
const VALID_CORRECTION_KINDS = new Set<CorrectionNote['kind']>([
  'correction',
  'clarification',
  'update',
  'retraction',
]);
const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const ISO_DATE_PATTERN = /^\d{4}-\d{2}-\d{2}(?:T\d{2}:\d{2}(?::\d{2}(?:\.\d{1,3})?)?(?:Z|[+-]\d{2}:\d{2}))?$/;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function asNonEmptyString(value: unknown): string | null {
  return typeof value === 'string' && value.trim().length > 0 ? value.trim() : null;
}

export function isValidSlug(value: string): boolean {
  return SLUG_PATTERN.test(value);
}

export function isIsoDateString(value: string): boolean {
  if (!ISO_DATE_PATTERN.test(value)) {
    return false;
  }
  const parsed = Date.parse(value);
  return !Number.isNaN(parsed);
}

export function sanitizeExternalUrl(rawUrl: string | undefined): string | null {
  if (!rawUrl || typeof rawUrl !== 'string') {
    return null;
  }
  const trimmed = rawUrl.trim();
  if (!trimmed) {
    return null;
  }
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

export function sanitizeMediaSrc(rawSrc: string | undefined): string | null {
  if (!rawSrc || typeof rawSrc !== 'string') {
    return null;
  }
  const trimmed = rawSrc.trim();
  if (!trimmed) {
    return null;
  }
  if (trimmed.startsWith('/') && !trimmed.startsWith('//')) {
    return trimmed;
  }
  return sanitizeExternalUrl(trimmed);
}

export function validateCategory(raw: unknown): {
  category: CategoryDefinition | null;
  issue: ValidationIssue | null;
} {
  if (!isRecord(raw)) {
    return {
      category: null,
      issue: { entity: 'category', identifier: 'unknown', message: 'Category must be an object.' },
    };
  }
  const slug = asNonEmptyString(raw.slug) as ContentSectionSlug | null;
  const label = asNonEmptyString(raw.label);
  const shortLabel = asNonEmptyString(raw.shortLabel);
  const path = asNonEmptyString(raw.path);
  const metaTitle = asNonEmptyString(raw.metaTitle);
  const metaDescription = asNonEmptyString(raw.metaDescription);
  const scopeSummary = asNonEmptyString(raw.scopeSummary);
  const coverageFocus = Array.isArray(raw.coverageFocus)
    ? raw.coverageFocus.filter((item): item is string => typeof item === 'string' && item.trim().length > 0)
    : [];

  if (
    !slug ||
    !VALID_CATEGORY_SLUGS.has(slug) ||
    !label ||
    !shortLabel ||
    !path ||
    !path.startsWith('/') ||
    !metaTitle ||
    !metaDescription ||
    !scopeSummary
  ) {
    return {
      category: null,
      issue: {
        entity: 'category',
        identifier: slug ?? 'unknown',
        message: 'Category is missing required fields or uses an unrecognized slug.',
      },
    };
  }

  return {
    category: { slug, label, shortLabel, path, metaTitle, metaDescription, scopeSummary, coverageFocus },
    issue: null,
  };
}

export function validateReference(
  raw: unknown,
  articleSlug: string,
  index: number
): { reference: ReferenceRecord | null; issue: ValidationIssue | null } {
  const identifier = `${articleSlug}#ref-${index + 1}`;
  if (!isRecord(raw)) {
    return {
      reference: null,
      issue: { entity: 'reference', identifier, message: 'Reference entry must be an object.' },
    };
  }

  const title = asNonEmptyString(raw.title);
  const publisher = asNonEmptyString(raw.publisher);
  const urlRaw = asNonEmptyString(raw.url);
  const accessedAt = asNonEmptyString(raw.accessedAt);
  const safeUrl = sanitizeExternalUrl(urlRaw ?? undefined);

  if (!title || !publisher || !safeUrl || !accessedAt || !isIsoDateString(accessedAt)) {
    return {
      reference: null,
      issue: {
        entity: 'reference',
        identifier,
        message: 'Reference requires non-empty title, publisher, safe http(s) url, and ISO accessedAt date.',
      },
    };
  }

  return {
    reference: {
      title,
      publisher,
      url: safeUrl,
      accessedAt,
      identifier: asNonEmptyString(raw.identifier) ?? undefined,
    },
    issue: null,
  };
}

export function validateAuthor(
  raw: unknown,
  index: number
): { author: AuthorProfile | null; issue: ValidationIssue | null } {
  const fallbackId = `authors[${index}]`;
  if (!isRecord(raw)) {
    return {
      author: null,
      issue: { entity: 'author', identifier: fallbackId, message: 'Author entry must be an object.' },
    };
  }

  const id = asNonEmptyString(raw.id);
  const name = asNonEmptyString(raw.name);
  const role = asNonEmptyString(raw.role);
  const verifiedQualifications = asNonEmptyString(raw.verifiedQualifications);
  const bio = asNonEmptyString(raw.bio);

  if (!id || !isValidSlug(id) || !name || !role || !verifiedQualifications || !bio) {
    return {
      author: null,
      issue: {
        entity: 'author',
        identifier: id ?? fallbackId,
        message: 'Author requires slug-safe id, name, role, verifiedQualifications, and bio.',
      },
    };
  }

  const links: AuthorLink[] = [];
  if (Array.isArray(raw.links)) {
    for (const linkItem of raw.links) {
      if (!isRecord(linkItem)) {
        continue;
      }
      const label = asNonEmptyString(linkItem.label);
      const url = sanitizeExternalUrl(asNonEmptyString(linkItem.url) ?? undefined);
      if (label && url) {
        links.push({ label, url });
      }
    }
  }

  return {
    author: {
      id,
      name,
      role,
      verifiedQualifications,
      bio,
      links,
      disclosures: asNonEmptyString(raw.disclosures) ?? undefined,
    },
    issue: null,
  };
}

function validateHeroImage(raw: unknown): HeroImage | null | undefined {
  if (raw === undefined || raw === null) {
    return undefined;
  }
  if (!isRecord(raw)) {
    return null;
  }
  const src = sanitizeMediaSrc(asNonEmptyString(raw.src) ?? undefined);
  const alt = asNonEmptyString(raw.alt);
  const credit = asNonEmptyString(raw.credit);
  if (!src || !alt || !credit) {
    return null;
  }
  return { src, alt, credit };
}

function parseCorrections(raw: unknown): CorrectionNote[] {
  if (!Array.isArray(raw)) {
    return [];
  }
  const notes: CorrectionNote[] = [];
  for (const item of raw) {
    if (!isRecord(item)) {
      continue;
    }
    const id = asNonEmptyString(item.id);
    const date = asNonEmptyString(item.date);
    const summary = asNonEmptyString(item.summary);
    const kind = item.kind as CorrectionNote['kind'];
    if (!id || !date || !isIsoDateString(date) || !summary || !VALID_CORRECTION_KINDS.has(kind)) {
      continue;
    }
    notes.push({
      id,
      date,
      summary,
      kind,
      affectedSection: asNonEmptyString(item.affectedSection) ?? undefined,
    });
  }
  return notes;
}

export function validateArticle(
  raw: unknown,
  authorsById: ReadonlyMap<string, AuthorProfile>,
  index: number
): { article: ArticleRecord | null; issues: ValidationIssue[] } {
  const issues: ValidationIssue[] = [];
  const fallbackId = `posts[${index}]`;
  if (!isRecord(raw)) {
    return {
      article: null,
      issues: [{ entity: 'article', identifier: fallbackId, message: 'Article entry must be an object.' }],
    };
  }

  const title = asNonEmptyString(raw.title);
  const slug = asNonEmptyString(raw.slug);
  const dek = asNonEmptyString(raw.dek);
  const category = raw.category as ContentSectionSlug;
  const type = raw.type as ContentType;
  const authorId = asNonEmptyString(raw.authorId);
  const publishedAt = asNonEmptyString(raw.publishedAt);
  const updatedAtRaw = asNonEmptyString(raw.updatedAt);
  const status = raw.status as PublicationStatus;

  const identifier = slug ?? fallbackId;

  if (!title || !slug || !isValidSlug(slug) || !dek) {
    issues.push({
      entity: 'article',
      identifier,
      message: 'Article requires non-empty title, slug-safe slug, and dek.',
    });
    return { article: null, issues };
  }

  if (!VALID_CATEGORY_SLUGS.has(category)) {
    issues.push({ entity: 'article', identifier, message: `Invalid category "${String(raw.category)}".` });
    return { article: null, issues };
  }

  if (!VALID_CONTENT_TYPES.has(type)) {
    issues.push({ entity: 'article', identifier, message: `Invalid type "${String(raw.type)}".` });
    return { article: null, issues };
  }

  if (!VALID_STATUSES.has(status)) {
    issues.push({ entity: 'article', identifier, message: `Invalid status "${String(raw.status)}".` });
    return { article: null, issues };
  }

  if (!authorId || !authorsById.has(authorId)) {
    issues.push({
      entity: 'article',
      identifier,
      message: `authorId "${authorId ?? ''}" does not match any validated author in authors.json.`,
    });
    return { article: null, issues };
  }

  if (!publishedAt || !isIsoDateString(publishedAt)) {
    issues.push({ entity: 'article', identifier, message: 'publishedAt must be a valid ISO date string.' });
    return { article: null, issues };
  }

  let updatedAt: string | undefined;
  if (updatedAtRaw) {
    if (!isIsoDateString(updatedAtRaw) || Date.parse(updatedAtRaw) < Date.parse(publishedAt)) {
      issues.push({
        entity: 'article',
        identifier,
        message: 'updatedAt must be a valid ISO date on or after publishedAt.',
      });
      return { article: null, issues };
    }
    updatedAt = updatedAtRaw;
  }

  const heroImage = validateHeroImage(raw.heroImage);
  if (heroImage === null) {
    issues.push({
      entity: 'article',
      identifier,
      message: 'heroImage requires non-empty safe src, alt, and credit when provided.',
    });
    return { article: null, issues };
  }

  const body = Array.isArray(raw.body)
    ? raw.body.filter((p): p is string => typeof p === 'string' && p.trim().length > 0)
    : [];
  if (body.length === 0) {
    issues.push({ entity: 'article', identifier, message: 'body must include at least one paragraph string.' });
    return { article: null, issues };
  }

  const references: ReferenceRecord[] = [];
  if (Array.isArray(raw.references)) {
    raw.references.forEach((rawRef, refIdx) => {
      const { reference, issue } = validateReference(rawRef, slug, refIdx);
      if (reference) {
        references.push(reference);
      } else if (issue) {
        issues.push(issue);
      }
    });
  }

  const tags = Array.isArray(raw.tags)
    ? raw.tags.filter((t): t is string => typeof t === 'string' && t.trim().length > 0)
    : [];

  return {
    article: {
      title,
      slug,
      dek,
      category,
      type,
      authorId,
      publishedAt,
      updatedAt,
      heroImage,
      body,
      references,
      status,
      reviewedBy: asNonEmptyString(raw.reviewedBy) ?? undefined,
      reviewStatus: asNonEmptyString(raw.reviewStatus) ?? undefined,
      corrections: parseCorrections(raw.corrections),
      tags,
    },
    issues,
  };
}

export interface ValidatedCatalog {
  authors: AuthorProfile[];
  articles: ArticleRecord[];
  publishedArticles: HydratedArticle[];
  issues: ValidationIssue[];
}

export function validateCatalog(rawPosts: unknown, rawAuthors: unknown): ValidatedCatalog {
  const issues: ValidationIssue[] = [];
  const authors: AuthorProfile[] = [];
  const authorsById = new Map<string, AuthorProfile>();

  if (Array.isArray(rawAuthors)) {
    rawAuthors.forEach((item, idx) => {
      const { author, issue } = validateAuthor(item, idx);
      if (issue) {
        issues.push(issue);
        return;
      }
      if (author) {
        if (authorsById.has(author.id)) {
          issues.push({
            entity: 'author',
            identifier: author.id,
            message: `Duplicate author id "${author.id}".`,
          });
          return;
        }
        authorsById.set(author.id, author);
        authors.push(author);
      }
    });
  } else {
    issues.push({ entity: 'author', identifier: 'authors.json', message: 'authors.json must be an array.' });
  }

  const articles: ArticleRecord[] = [];
  const seenSlugs = new Set<string>();

  if (Array.isArray(rawPosts)) {
    rawPosts.forEach((item, idx) => {
      const { article, issues: articleIssues } = validateArticle(item, authorsById, idx);
      issues.push(...articleIssues);
      if (!article) {
        return;
      }
      if (seenSlugs.has(article.slug)) {
        issues.push({
          entity: 'article',
          identifier: article.slug,
          message: `Duplicate article slug "${article.slug}".`,
        });
        return;
      }
      seenSlugs.add(article.slug);
      articles.push(article);
    });
  } else {
    issues.push({ entity: 'article', identifier: 'posts.json', message: 'posts.json must be an array.' });
  }

  const publishedArticles: HydratedArticle[] = articles
    .filter((article) => article.status === 'published')
    .sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt))
    .map((article) => ({
      ...article,
      author: authorsById.get(article.authorId)!,
    }));

  return { authors, articles, publishedArticles, issues };
}

export function filterPostsBySection(
  posts: readonly HydratedArticle[],
  section: SectionSlug
): HydratedArticle[] {
  if (section === 'home' || section === 'latest-news') {
    return [...posts];
  }
  if (section === 'about') {
    return [];
  }
  return posts.filter((post) => post.category === section);
}

export function filterPostsByType(
  posts: readonly HydratedArticle[],
  contentType: ContentType | 'all'
): HydratedArticle[] {
  if (contentType === 'all') {
    return [...posts];
  }
  return posts.filter((post) => post.type === contentType);
}

export function getArticleBySlug(
  posts: readonly HydratedArticle[],
  slug: string
): HydratedArticle | undefined {
  return posts.find((post) => post.slug === slug);
}

export function getPublishedAuthors(posts: readonly HydratedArticle[]): AuthorProfile[] {
  const byId = new Map<string, AuthorProfile>();
  for (const post of posts) {
    if (!byId.has(post.author.id)) {
      byId.set(post.author.id, post.author);
    }
  }
  return Array.from(byId.values()).sort((a, b) => a.name.localeCompare(b.name));
}

export interface PublishedCorrection {
  articleSlug: string;
  articleTitle: string;
  category: ContentSectionSlug;
  note: CorrectionNote;
}

export function getCorrectionsFromPosts(posts: readonly HydratedArticle[]): PublishedCorrection[] {
  const items: PublishedCorrection[] = [];
  for (const post of posts) {
    for (const note of post.corrections) {
      items.push({
        articleSlug: post.slug,
        articleTitle: post.title,
        category: post.category,
        note,
      });
    }
  }
  return items.sort((a, b) => Date.parse(b.note.date) - Date.parse(a.note.date));
}

export function formatPublicationDate(iso: string): string {
  const parsed = Date.parse(iso);
  if (Number.isNaN(parsed)) {
    return iso;
  }
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(parsed));
}

export function estimateReadingMinutes(paragraphs: readonly string[]): number {
  const words = paragraphs
    .join(' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}
