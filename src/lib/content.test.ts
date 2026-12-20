import assert from 'node:assert/strict';
import test from 'node:test';
import {
  estimateReadingMinutes,
  filterPostsBySection,
  filterPostsByType,
  getArticleBySlug,
  getCorrectionsFromPosts,
  getPublishedAuthors,
  isIsoDateString,
  isValidSlug,
  sanitizeExternalUrl,
  validateCatalog,
  validateCategory,
  validateReference,
} from './content';
import { generateSitemapXml, getRouteMeta, parseRoute } from './routing';
import { CATEGORIES, DESK_SECTIONS, SECTIONS } from './sections';

const testAuthors = [
  {
    id: 'test-author',
    name: 'Test Author',
    role: 'Unit Test Editor',
    verifiedQualifications: 'Unit test qualification fixture',
    bio: 'Fixture bio used strictly for automated validation tests.',
    links: [
      { label: 'Profile', url: 'https://example.org/author' },
      { label: 'Unsafe', url: 'javascript:alert(1)' },
    ],
  },
];

const testPosts = [
  {
    title: 'Published Fixture Article',
    slug: 'published-fixture',
    dek: 'Fixture verifying published-only filtering and NewsArticle JSON-LD.',
    category: 'clinical-trials',
    type: 'research-summary',
    authorId: 'test-author',
    publishedAt: '2026-03-01T00:00:00Z',
    updatedAt: '2026-03-03T00:00:00Z',
    heroImage: {
      src: '/src/assets/images/test.jpg',
      alt: 'Test alt description',
      credit: 'Test credit',
    },
    body: ['Sample paragraph text for automated reading time calculation.'],
    references: [
      {
        title: 'Primary Fixture Source',
        publisher: 'Example Publisher',
        url: 'https://example.org/source',
        accessedAt: '2026-03-01',
      },
    ],
    status: 'published',
    reviewedBy: 'Test Reviewer',
    reviewStatus: 'Fixture check passed',
    corrections: [
      {
        id: 'corr-1',
        date: '2026-03-02',
        kind: 'clarification',
        summary: 'Unit test clarification record.',
        affectedSection: 'Methods',
      },
    ],
    tags: ['test'],
  },
  {
    title: 'Draft Fixture Article',
    slug: 'draft-fixture',
    dek: 'Must never appear on site or sitemap.',
    category: 'drug-discovery',
    type: 'news',
    authorId: 'test-author',
    publishedAt: '2026-04-01T00:00:00Z',
    body: ['Draft body.'],
    references: [],
    status: 'draft',
    corrections: [
      {
        id: 'corr-draft',
        date: '2026-04-02',
        kind: 'correction',
        summary: 'Must not leak from draft article.',
      },
    ],
    tags: [],
  },
  {
    title: 'In Review Fixture Article',
    slug: 'in-review-fixture',
    dek: 'Must never appear on site or sitemap.',
    category: 'biotechnology',
    type: 'opinion',
    authorId: 'test-author',
    publishedAt: '2026-04-05T00:00:00Z',
    body: ['Review body.'],
    references: [],
    status: 'in_review',
    corrections: [],
    tags: [],
  },
];

test('all 10 required sections and 8 categories validate cleanly', () => {
  assert.equal(SECTIONS.length, 10);
  assert.equal(DESK_SECTIONS.length, 8);
  assert.equal(CATEGORIES.length, 8);
  for (const cat of CATEGORIES) {
    const result = validateCategory(cat);
    assert.equal(result.issue, null);
    assert.equal(result.category?.slug, cat.slug);
  }
});

test('validateReference enforces title, publisher, safe http(s) url, and ISO accessedAt', () => {
  const valid = validateReference(
    {
      title: 'Ref',
      publisher: 'Pub',
      url: 'https://example.org/ref',
      accessedAt: '2026-03-01',
    },
    'sample',
    0
  );
  assert.equal(valid.issue, null);
  assert.ok(valid.reference);

  const badUrl = validateReference(
    {
      title: 'Bad',
      publisher: 'Pub',
      url: 'javascript:alert(1)',
      accessedAt: '2026-03-01',
    },
    'sample',
    1
  );
  assert.equal(badUrl.reference, null);
  assert.ok(badUrl.issue);

  const missingAccessed = validateReference(
    {
      title: 'Bad Date',
      publisher: 'Pub',
      url: 'https://example.org/ref',
    },
    'sample',
    2
  );
  assert.equal(missingAccessed.reference, null);
  assert.ok(missingAccessed.issue);
});

test('validateCatalog links authorId, rejects invalid records and duplicate slugs, and exposes only published articles', () => {
  const invalidHero = {
    ...testPosts[0],
    slug: 'missing-credit',
    heroImage: { src: '/a.jpg', alt: 'Alt only' },
  };
  const unknownAuthor = {
    ...testPosts[0],
    slug: 'unknown-author',
    authorId: 'missing-author',
  };
  const duplicateSlug = {
    ...testPosts[0],
  };

  const catalog = validateCatalog(
    [...testPosts, invalidHero, unknownAuthor, duplicateSlug],
    testAuthors
  );

  assert.equal(catalog.authors.length, 1);
  assert.equal(catalog.authors[0]?.links.length, 1); // unsafe link stripped
  assert.equal(catalog.articles.length, 3); // published, draft, in_review
  assert.equal(catalog.publishedArticles.length, 1);
  assert.equal(catalog.publishedArticles[0]?.slug, 'published-fixture');
  assert.equal(catalog.issues.length, 3); // missing-credit, unknown-author, duplicate slug

  assert.equal(getArticleBySlug(catalog.publishedArticles, 'draft-fixture'), undefined);
  assert.equal(getArticleBySlug(catalog.publishedArticles, 'in-review-fixture'), undefined);
  assert.equal(getPublishedAuthors(catalog.publishedArticles).length, 1);
  assert.equal(getCorrectionsFromPosts(catalog.publishedArticles).length, 1);
});

test('helpers validate slugs, ISO dates, URLs, reading time, and filters', () => {
  assert.equal(isValidSlug('valid-slug-2026'), true);
  assert.equal(isValidSlug('Invalid Slug!'), false);
  assert.equal(isIsoDateString('2026-03-01'), true);
  assert.equal(isIsoDateString('2026-03-01T10:00:00Z'), true);
  assert.equal(isIsoDateString('not-a-date'), false);
  assert.equal(sanitizeExternalUrl('data:text/html,hi'), null);
  assert.equal(estimateReadingMinutes(['Short note']), 1);

  const catalog = validateCatalog(testPosts, testAuthors);
  assert.equal(filterPostsBySection(catalog.publishedArticles, 'clinical-trials').length, 1);
  assert.equal(filterPostsBySection(catalog.publishedArticles, 'biotechnology').length, 0);
  assert.equal(filterPostsByType(catalog.publishedArticles, 'research-summary').length, 1);
  assert.equal(filterPostsByType(catalog.publishedArticles, 'opinion').length, 0);
});

test('getRouteMeta emits NewsArticle JSON-LD and OG metadata for published articles', () => {
  const catalog = validateCatalog(testPosts, testAuthors);
  const article = catalog.publishedArticles[0]!;
  const meta = getRouteMeta(
    { kind: 'article', slug: article.slug },
    'https://formulary.example',
    article
  );
  assert.equal(meta.ogType, 'article');
  assert.equal(meta.canonicalUrl, 'https://formulary.example/article/published-fixture');
  assert.equal(meta.ogImage, 'https://formulary.example/src/assets/images/test.jpg');
  assert.equal(meta.jsonLd['@type'], 'NewsArticle');
  assert.equal(meta.jsonLd.articleSection, 'Clinical Trials');
  assert.equal(meta.articlePublishedTime, '2026-03-01T00:00:00Z');
  assert.equal(meta.articleModifiedTime, '2026-03-03T00:00:00Z');
});

test('generateSitemapXml includes only published articles and escapes XML cleanly', () => {
  const catalog = validateCatalog(testPosts, testAuthors);
  const xml = generateSitemapXml(catalog.publishedArticles, 'https://formulary.example');
  assert.ok(xml.includes('<loc>https://formulary.example/article/published-fixture</loc>'));
  assert.ok(xml.includes('<lastmod>2026-03-03</lastmod>'));
  assert.ok(!xml.includes('draft-fixture'));
  assert.ok(!xml.includes('in-review-fixture'));
});

test('parseRoute resolves all sections, governance pages, articles, and 404s', () => {
  assert.deepEqual(parseRoute('/'), { kind: 'section', slug: 'home' });
  assert.deepEqual(parseRoute('/clinical-trials/'), { kind: 'section', slug: 'clinical-trials' });
  assert.deepEqual(parseRoute('/corrections'), { kind: 'corrections' });
  assert.deepEqual(parseRoute('/article/published-fixture'), {
    kind: 'article',
    slug: 'published-fixture',
  });
  assert.deepEqual(parseRoute('/missing/route'), { kind: 'not-found', path: '/missing/route' });
});
