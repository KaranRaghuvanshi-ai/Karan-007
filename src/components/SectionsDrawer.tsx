import { useEffect, useRef } from 'react';
import { ArrowRight, X } from 'lucide-react';
import { SECTIONS } from '../lib/sections';
import type { RouteMatch } from '../lib/routing';

interface SectionsDrawerProps {
  isOpen: boolean;
  currentRoute: RouteMatch;
  onClose: () => void;
  onNavigate: (path: string) => void;
}

const GOVERNANCE_LINKS = [
  { label: 'Authors & Contributors', path: '/authors', matchKind: 'authors' as const },
  {
    label: 'Editorial Standards',
    path: '/editorial-standards',
    matchKind: 'editorial-standards' as const,
  },
  { label: 'Corrections Policy', path: '/corrections', matchKind: 'corrections' as const },
  { label: 'Privacy Notice', path: '/privacy', matchKind: 'privacy' as const },
];

export function SectionsDrawer({
  isOpen,
  currentRoute,
  onClose,
  onNavigate,
}: SectionsDrawerProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) {
      return;
    }
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  const handleLinkClick = (event: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
      return;
    }
    event.preventDefault();
    onNavigate(path);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="sections-drawer-title"
    >
      <div
        className="fixed inset-0 bg-ink/40 transition-opacity duration-200"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative z-10 flex h-full w-full max-w-md flex-col overflow-y-auto border-l border-rule bg-paper shadow-2xl">
        <div className="flex items-center justify-between border-b border-rule px-6 py-4">
          <h2 id="sections-drawer-title" className="font-display text-xl font-medium text-ink">
            Sections
          </h2>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close sections directory"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center border border-transparent text-ink-secondary transition-colors duration-150 hover:border-rule hover:bg-surface hover:text-ink"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <nav aria-label="All publication sections" className="flex-1 px-6 py-6">
          <ul className="divide-y divide-rule">
            {SECTIONS.map((section, index) => {
              const isActive =
                currentRoute.kind === 'section' && currentRoute.slug === section.slug;
              return (
                <li key={section.slug}>
                  <a
                    href={section.path}
                    onClick={(e) => handleLinkClick(e, section.path)}
                    aria-current={isActive ? 'page' : undefined}
                    className="group flex min-h-[48px] items-center justify-between gap-4 py-3.5 transition-colors duration-150 hover:text-accent"
                  >
                    <div className="min-w-0">
                      <div className="flex items-baseline gap-3">
                        <span className="font-mono text-xs tabular-nums text-ink-muted">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <span
                          className={`font-display text-lg ${
                            isActive ? 'font-semibold text-accent' : 'font-medium text-ink group-hover:text-accent'
                          }`}
                        >
                          {section.label}
                        </span>
                      </div>
                    </div>
                    <ArrowRight
                      className="h-4 w-4 shrink-0 text-ink-muted transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-accent"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="mt-8 border-t border-rule pt-6">
            <h3 className="text-xs font-semibold tracking-wider text-ink-muted">
              Editorial Governance
            </h3>
            <ul className="mt-3 space-y-1">
              {GOVERNANCE_LINKS.map((item) => {
                const isActive = currentRoute.kind === item.matchKind;
                return (
                  <li key={item.path}>
                    <a
                      href={item.path}
                      onClick={(e) => handleLinkClick(e, item.path)}
                      aria-current={isActive ? 'page' : undefined}
                      className={`inline-flex min-h-[40px] items-center text-sm transition-colors duration-150 ${
                        isActive
                          ? 'font-semibold text-accent'
                          : 'text-ink-secondary hover:text-ink hover:underline'
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </nav>
      </div>
    </div>
  );
}
