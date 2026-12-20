import { ArrowRight } from 'lucide-react';
import type { HydratedArticle } from '../types/editorial';
import { CONTENT_TYPES, DESK_SECTIONS } from '../lib/sections';
import { ArticleCard } from './ArticleCard';
import { EditorialImage } from './EditorialImage';
import { SectionEmptyState } from './SectionEmptyState';

const HERO_IMAGE = '/src/assets/images/formulary_hero_stilllife_1797771051361.jpg';

interface HomeViewProps {
  posts: readonly HydratedArticle[];
  onNavigate: (path: string) => void;
}

export function HomeView({ posts, onNavigate }: HomeViewProps) {
  const lead = posts[0];
  const secondary = posts.slice(1, 4);
  const compact = posts.slice(4, 10);

  const handleLinkClick = (event: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
      return;
    }
    event.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
      {/* Broadsheet Hero */}
      <section className="grid grid-cols-1 items-stretch gap-8 border-b border-rule py-10 lg:grid-cols-12 lg:gap-12 lg:py-16">
        <div className="flex flex-col justify-center lg:col-span-5">
          <p className="text-xs font-semibold tracking-wider text-accent">
            Pharmaceutical, Biotech &amp; Clinical Journalism
          </p>
          <h1 className="mt-4 font-display text-4xl font-medium leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-[3.35rem]">
            Evidence-led reporting across modern therapeutics.
          </h1>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-ink-secondary">
            Formulary covers the pharmaceutical industry, drug discovery, biotechnology, clinical
            trials, research science, and AI in healthcare—with strict separation between news,
            opinion, research summaries, and interviews.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-5">
            <a
              href="/latest-news"
              onClick={(e) => handleLinkClick(e, '/latest-news')}
              className="inline-flex min-h-[44px] items-center gap-2 bg-accent px-5 py-2.5 text-sm font-semibold text-paper whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-accent-hover"
            >
              <span>Latest News</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
            <a
              href="/editorial-standards"
              onClick={(e) => handleLinkClick(e, '/editorial-standards')}
              className="inline-flex min-h-[44px] items-center text-sm font-medium text-ink underline decoration-rule-strong underline-offset-4 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-accent hover:decoration-accent"
            >
              Editorial Standards
            </a>
          </div>
        </div>

        <div className="lg:col-span-7">
          <EditorialImage
            src={HERO_IMAGE}
            alt="Clear borosilicate laboratory glassware, amber bottles, and an open blank archival notebook on a limestone bench in natural window light."
            aspectClassName="aspect-[16/9] lg:h-full lg:aspect-[16/10]"
            className="h-full"
            priority
          />
        </div>
      </section>

      {/* Current Dispatch Feed (wired to posts.json) */}
      <section aria-labelledby="dispatch-heading" className="border-b border-rule py-14 lg:py-16">
        <div className="flex flex-col gap-2 pb-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 id="dispatch-heading" className="font-display text-2xl font-medium text-ink sm:text-3xl">
              Current Edition
            </h2>
            <p className="mt-1 text-sm text-ink-secondary">
              Published dispatches across all Formulary reporting desks.
            </p>
          </div>
          <a
            href="/latest-news"
            onClick={(e) => handleLinkClick(e, '/latest-news')}
            className="text-sm font-medium text-accent whitespace-nowrap shrink-0 hover:underline"
          >
            View all dispatches
          </a>
        </div>

        {lead ? (
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <ArticleCard article={lead} variant="lead" onNavigate={onNavigate} />
            </div>
            <div className="flex flex-col gap-8 border-t border-rule pt-8 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
              {secondary.map((article) => (
                <ArticleCard
                  key={article.slug}
                  article={article}
                  variant="secondary"
                  onNavigate={onNavigate}
                />
              ))}
              {compact.length > 0 && (
                <div className="divide-y divide-rule border-t border-rule pt-2">
                  {compact.map((article) => (
                    <ArticleCard
                      key={article.slug}
                      article={article}
                      variant="compact"
                      onNavigate={onNavigate}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        ) : (
          <SectionEmptyState
            heading="No articles have been published yet."
            description="This publication shell is ready for verified reporting, attributed author profiles, and source-linked references stored in posts.json. No placeholder articles, synthetic bylines, or unverified medical claims are displayed."
            actionLabel="Read editorial standards"
            actionPath="/editorial-standards"
            onNavigate={onNavigate}
          />
        )}
      </section>

      {/* Complete 8 Content Desks Directory */}
      <section aria-labelledby="desks-heading" className="border-b border-rule py-14 lg:py-16">
        <div className="max-w-2xl pb-8">
          <h2 id="desks-heading" className="font-display text-2xl font-medium text-ink sm:text-3xl">
            Coverage Desks
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
            Explore dedicated sections spanning regulatory policy, laboratory science, therapeutics
            development, clinical evidence, and computational healthcare.
          </p>
        </div>

        <div className="grid grid-cols-1 divide-y divide-rule border-y border-rule sm:grid-cols-2 sm:gap-x-10 lg:grid-cols-4 lg:gap-x-8">
          {DESK_SECTIONS.map((desk, index) => (
            <article
              key={desk.slug}
              className="flex flex-col justify-between py-6 sm:py-7"
            >
              <div>
                <p className="font-mono text-xs tabular-nums text-ink-muted">
                  {String(index + 1).padStart(2, '0')}
                </p>
                <h3 className="mt-2 font-display text-xl font-medium text-ink">
                  <a
                    href={desk.path}
                    onClick={(e) => handleLinkClick(e, desk.path)}
                    className="transition-colors duration-150 hover:text-accent hover:underline"
                  >
                    {desk.label}
                  </a>
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  {desk.scopeSummary}
                </p>
              </div>
              <div className="mt-4">
                <a
                  href={desk.path}
                  onClick={(e) => handleLinkClick(e, desk.path)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink transition-colors duration-150 hover:text-accent"
                >
                  <span>Open desk</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Content-Type Labelling Framework */}
      <section aria-labelledby="taxonomy-heading" className="pt-14 lg:pt-16">
        <div className="flex flex-col gap-2 pb-8 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <h2
              id="taxonomy-heading"
              className="font-display text-2xl font-medium text-ink sm:text-3xl"
            >
              How Formulary Labels Reporting
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
              Every piece published on Formulary carries an explicit format label and verification
              requirement so readers can distinguish reporting from commentary and primary science.
            </p>
          </div>
          <a
            href="/corrections"
            onClick={(e) => handleLinkClick(e, '/corrections')}
            className="text-sm font-medium text-accent whitespace-nowrap shrink-0 hover:underline"
          >
            Corrections policy
          </a>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {CONTENT_TYPES.map((type) => (
            <div key={type.id} className="border-t border-rule-strong pt-5">
              <h3 className="font-display text-lg font-medium text-ink">{type.label}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-secondary">{type.description}</p>
              <p className="mt-3 text-xs leading-relaxed text-ink-muted">{type.reviewStandard}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
