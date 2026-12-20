import { Menu } from 'lucide-react';
import { PRIMARY_NAV_SLUGS, SECTION_BY_SLUG } from '../lib/sections';
import type { RouteMatch } from '../lib/routing';

interface SiteHeaderProps {
  currentRoute: RouteMatch;
  onNavigate: (path: string) => void;
  onOpenSections: () => void;
}

export function SiteHeader({ currentRoute, onNavigate, onOpenSections }: SiteHeaderProps) {
  const handleLinkClick = (event: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
      return;
    }
    event.preventDefault();
    onNavigate(path);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-rule bg-paper/95 backdrop-blur-sm">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-paper"
      >
        Skip to main content
      </a>

      <div className="mx-auto flex h-14 max-w-[1240px] items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, '/')}
          className="font-display text-2xl font-semibold tracking-tight text-ink whitespace-nowrap shrink-0 transition-opacity duration-150 hover:opacity-80"
        >
          Formulary
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 md:flex lg:gap-8"
        >
          {PRIMARY_NAV_SLUGS.map((slug) => {
            const section = SECTION_BY_SLUG[slug];
            const isActive = currentRoute.kind === 'section' && currentRoute.slug === slug;
            return (
              <a
                key={slug}
                href={section.path}
                onClick={(e) => handleLinkClick(e, section.path)}
                aria-current={isActive ? 'page' : undefined}
                className={`border-b py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  isActive
                    ? 'border-accent text-ink'
                    : 'border-transparent text-ink-secondary hover:border-rule-strong hover:text-ink'
                }`}
              >
                {section.shortLabel}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenSections}
            aria-label="Open sections directory"
            aria-haspopup="dialog"
            className="inline-flex min-h-[40px] items-center gap-2 border border-rule-strong bg-paper px-4 py-2 text-xs font-semibold tracking-wide text-ink whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-ink hover:bg-surface"
          >
            <Menu className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Sections</span>
          </button>
        </div>
      </div>
    </header>
  );
}
