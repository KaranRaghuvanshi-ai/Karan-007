import { SECTIONS } from '../lib/sections';
import { NewsletterSignup } from './NewsletterSignup';

interface SiteFooterProps {
  onNavigate: (path: string) => void;
}

export function SiteFooter({ onNavigate }: SiteFooterProps) {
  const handleClick = (event: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
      return;
    }
    event.preventDefault();
    onNavigate(path);
  };

  const firstColumn = SECTIONS.slice(0, 5);
  const secondColumn = SECTIONS.slice(5, 10);

  return (
    <footer className="mt-20 border-t border-rule bg-surface">
      <div className="mx-auto max-w-[1240px] px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <NewsletterSignup onNavigate={onNavigate} />

        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <a
              href="/"
              onClick={(e) => handleClick(e, '/')}
              className="font-display text-2xl font-semibold tracking-tight text-ink"
            >
              Formulary
            </a>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-ink-secondary">
              Independent editorial architecture for pharmaceutical industry reporting, biomedical
              research summaries, clinical trials, biotechnology, and AI in healthcare.
            </p>
          </div>

          <div className="md:col-span-2">
            <h2 className="font-sans text-xs font-semibold tracking-wider text-ink">
              Sections
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-ink-secondary">
              {firstColumn.map((section) => (
                <li key={section.slug}>
                  <a
                    href={section.path}
                    onClick={(e) => handleClick(e, section.path)}
                    className="transition-colors duration-150 hover:text-ink hover:underline"
                  >
                    {section.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h2 className="font-sans text-xs font-semibold tracking-wider text-ink">
              Desks
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-ink-secondary">
              {secondColumn.map((section) => (
                <li key={section.slug}>
                  <a
                    href={section.path}
                    onClick={(e) => handleClick(e, section.path)}
                    className="transition-colors duration-150 hover:text-ink hover:underline"
                  >
                    {section.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h2 className="font-sans text-xs font-semibold tracking-wider text-ink">
              Governance
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-ink-secondary">
              <li>
                <a
                  href="/authors"
                  onClick={(e) => handleClick(e, '/authors')}
                  className="transition-colors duration-150 hover:text-ink hover:underline"
                >
                  Authors &amp; Contributors
                </a>
              </li>
              <li>
                <a
                  href="/editorial-standards"
                  onClick={(e) => handleClick(e, '/editorial-standards')}
                  className="transition-colors duration-150 hover:text-ink hover:underline"
                >
                  Editorial Standards
                </a>
              </li>
              <li>
                <a
                  href="/corrections"
                  onClick={(e) => handleClick(e, '/corrections')}
                  className="transition-colors duration-150 hover:text-ink hover:underline"
                >
                  Corrections Policy
                </a>
              </li>
              <li>
                <a
                  href="/privacy"
                  onClick={(e) => handleClick(e, '/privacy')}
                  className="transition-colors duration-150 hover:text-ink hover:underline"
                >
                  Privacy Notice
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-rule pt-6 text-xs text-ink-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Formulary. Content provided for informational purposes only.</p>
          <p>Not medical advice. Always consult qualified clinical guidance.</p>
        </div>
      </div>
    </footer>
  );
}
