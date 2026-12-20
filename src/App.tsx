import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import rawAuthors from './data/authors.json';
import rawPosts from './data/posts.json';
import { getArticleBySlug, validateCatalog } from './lib/content';
import { getRouteMeta, parseRoute } from './lib/routing';
import { SECTION_BY_SLUG } from './lib/sections';
import { ArticleView } from './components/ArticleView';
import {
  AboutView,
  AuthorsView,
  CorrectionsView,
  EditorialStandardsView,
  NotFoundView,
  PrivacyView,
} from './components/GovernanceViews';
import { HomeView } from './components/HomeView';
import { SectionView } from './components/SectionView';
import { SectionsDrawer } from './components/SectionsDrawer';
import { SiteFooter } from './components/SiteFooter';
import { SiteHeader } from './components/SiteHeader';

const CATALOG = validateCatalog(rawPosts, rawAuthors);
const PUBLISHED_ARTICLES = CATALOG.publishedArticles;

if (import.meta.env.DEV && CATALOG.issues.length > 0) {
  console.warn('Formulary catalog validation issues:', CATALOG.issues);
}

function upsertMetaTag(
  selector: string,
  attribute: 'name' | 'property',
  key: string,
  value: string
) {
  let element = document.head.querySelector<HTMLMetaElement>(selector);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute('content', value);
}

function removeMetaTag(selector: string) {
  document.head.querySelector(selector)?.remove();
}

export default function App() {
  const [pathname, setPathname] = useState<string>(() => window.location.pathname);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const mainRef = useRef<HTMLElement>(null);
  const isFirstRender = useRef(true);

  const route = useMemo(() => parseRoute(pathname), [pathname]);
  const activeArticle = useMemo(
    () => (route.kind === 'article' ? getArticleBySlug(PUBLISHED_ARTICLES, route.slug) : undefined),
    [route]
  );

  const navigate = useCallback((targetPath: string) => {
    if (targetPath === window.location.pathname) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    window.history.pushState({}, '', targetPath);
    setPathname(targetPath);
    setDrawerOpen(false);
    window.scrollTo({ top: 0 });
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      setPathname(window.location.pathname);
      setDrawerOpen(false);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    const meta = getRouteMeta(route, window.location.origin, activeArticle);
    document.title = meta.title;
    upsertMetaTag('meta[name="description"]', 'name', 'description', meta.description);
    upsertMetaTag('meta[property="og:title"]', 'property', 'og:title', meta.title);
    upsertMetaTag('meta[property="og:description"]', 'property', 'og:description', meta.description);
    upsertMetaTag('meta[property="og:type"]', 'property', 'og:type', meta.ogType);
    upsertMetaTag('meta[property="og:url"]', 'property', 'og:url', meta.canonicalUrl);
    upsertMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', meta.title);
    upsertMetaTag(
      'meta[name="twitter:description"]',
      'name',
      'twitter:description',
      meta.description
    );

    if (meta.ogImage) {
      upsertMetaTag('meta[property="og:image"]', 'property', 'og:image', meta.ogImage);
      upsertMetaTag('meta[name="twitter:image"]', 'name', 'twitter:image', meta.ogImage);
    } else {
      removeMetaTag('meta[property="og:image"]');
      removeMetaTag('meta[name="twitter:image"]');
    }

    if (meta.articlePublishedTime) {
      upsertMetaTag(
        'meta[property="article:published_time"]',
        'property',
        'article:published_time',
        meta.articlePublishedTime
      );
    } else {
      removeMetaTag('meta[property="article:published_time"]');
    }

    if (meta.articleModifiedTime) {
      upsertMetaTag(
        'meta[property="article:modified_time"]',
        'property',
        'article:modified_time',
        meta.articleModifiedTime
      );
    } else {
      removeMetaTag('meta[property="article:modified_time"]');
    }

    let canonicalLink = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', meta.canonicalUrl);

    const jsonLdEl = document.getElementById('formulary-jsonld');
    if (jsonLdEl) {
      jsonLdEl.textContent = JSON.stringify(meta.jsonLd);
    }

    if (isFirstRender.current) {
      isFirstRender.current = false;
    } else {
      mainRef.current?.focus({ preventScroll: true });
    }
  }, [route, activeArticle]);

  return (
    <div className="flex min-h-screen flex-col bg-paper text-ink">
      <SiteHeader
        currentRoute={route}
        onNavigate={navigate}
        onOpenSections={() => setDrawerOpen(true)}
      />

      <main id="main-content" ref={mainRef} tabIndex={-1} className="flex-1 focus:outline-none">
        {route.kind === 'section' && route.slug === 'home' && (
          <HomeView posts={PUBLISHED_ARTICLES} onNavigate={navigate} />
        )}
        {route.kind === 'section' && route.slug === 'about' && (
          <AboutView onNavigate={navigate} />
        )}
        {route.kind === 'section' && route.slug !== 'home' && route.slug !== 'about' && (
          <SectionView
            key={route.slug}
            section={SECTION_BY_SLUG[route.slug]}
            posts={PUBLISHED_ARTICLES}
            onNavigate={navigate}
          />
        )}
        {route.kind === 'article' && activeArticle && (
          <ArticleView article={activeArticle} onNavigate={navigate} />
        )}
        {route.kind === 'article' && !activeArticle && (
          <NotFoundView path={`/article/${route.slug}`} onNavigate={navigate} />
        )}
        {route.kind === 'authors' && (
          <AuthorsView posts={PUBLISHED_ARTICLES} onNavigate={navigate} />
        )}
        {route.kind === 'editorial-standards' && (
          <EditorialStandardsView onNavigate={navigate} />
        )}
        {route.kind === 'corrections' && (
          <CorrectionsView posts={PUBLISHED_ARTICLES} onNavigate={navigate} />
        )}
        {route.kind === 'privacy' && <PrivacyView onNavigate={navigate} />}
        {route.kind === 'not-found' && <NotFoundView path={route.path} onNavigate={navigate} />}
      </main>

      <SiteFooter onNavigate={navigate} />

      <SectionsDrawer
        isOpen={drawerOpen}
        currentRoute={route}
        onClose={() => setDrawerOpen(false)}
        onNavigate={navigate}
      />
    </div>
  );
}
