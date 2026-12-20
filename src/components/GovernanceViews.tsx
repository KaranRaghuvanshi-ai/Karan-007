import { ExternalLink } from 'lucide-react';
import type { HydratedArticle } from '../types/editorial';
import {
  formatPublicationDate,
  getCorrectionsFromPosts,
  getPublishedAuthors,
  sanitizeExternalUrl,
} from '../lib/content';
import { CONTENT_TYPES, DESK_SECTIONS, SECTION_BY_SLUG } from '../lib/sections';
import { EditorialImage } from './EditorialImage';
import { SectionEmptyState } from './SectionEmptyState';

const ARCHIVE_IMAGE = '/src/assets/images/formulary_about_archive_1797771051275.jpg';

interface NavProps {
  onNavigate: (path: string) => void;
}

function Breadcrumb({ label, onNavigate }: { label: string; onNavigate: (path: string) => void }) {
  return (
    <nav aria-label="Breadcrumb" className="text-xs text-ink-muted">
      <ol className="flex flex-wrap items-center gap-2">
        <li>
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            className="hover:text-ink hover:underline"
          >
            Home
          </a>
        </li>
        <li aria-hidden="true">/</li>
        <li aria-current="page" className="font-medium text-ink">
          {label}
        </li>
      </ol>
    </nav>
  );
}

export function AboutView({ onNavigate }: NavProps) {
  return (
    <div className="mx-auto max-w-[1240px] px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <Breadcrumb label="About" onNavigate={onNavigate} />

      <div className="mt-8 grid grid-cols-1 items-stretch gap-10 border-b border-rule pb-14 lg:grid-cols-12">
        <div className="flex flex-col justify-center lg:col-span-6">
          <h1 className="font-display text-4xl font-medium tracking-tight text-ink sm:text-5xl">
            About Formulary
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-secondary">
            Formulary is an editorial platform built to cover the pharmaceutical industry, drug
            discovery, biotechnology, clinical trials, research science, and AI in healthcare with
            clear sourcing and transparent format labelling.
          </p>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-secondary">
            Every section separates factual news reporting, signed opinion, peer-reviewed research
            summaries, and attributed practitioner interviews. Publications are expected to link
            primary sources, disclose conflicts of interest, and record post-publication
            corrections visibly.
          </p>
        </div>
        <div className="lg:col-span-6">
          <EditorialImage
            src={ARCHIVE_IMAGE}
            alt="Quiet scientific research library reading table with natural daylight and unlabelled linen archive volumes."
            aspectClassName="aspect-[4/3] lg:h-full lg:aspect-auto"
            className="h-full"
            priority
          />
        </div>
      </div>

      <section aria-labelledby="about-desks-heading" className="py-12">
        <h2 id="about-desks-heading" className="font-display text-2xl font-medium text-ink">
          Coverage Scope
        </h2>
        <dl className="mt-6 grid grid-cols-1 divide-y divide-rule border-y border-rule md:grid-cols-2 md:gap-x-10">
          {DESK_SECTIONS.map((desk) => (
            <div key={desk.slug} className="py-5">
              <dt className="font-display text-lg font-medium text-ink">
                <a
                  href={desk.path}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(desk.path);
                  }}
                  className="hover:text-accent hover:underline"
                >
                  {desk.label}
                </a>
              </dt>
              <dd className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                {desk.scopeSummary}
              </dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}

export function AuthorsView({
  posts,
  onNavigate,
}: NavProps & { posts: readonly HydratedArticle[] }) {
  const authors = getPublishedAuthors(posts);

  return (
    <div className="mx-auto max-w-[1240px] px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <Breadcrumb label="Authors & Contributors" onNavigate={onNavigate} />

      <header className="mt-6 border-b border-rule pb-8">
        <h1 className="font-display text-4xl font-medium tracking-tight text-ink sm:text-5xl">
          Authors &amp; Contributors
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-secondary">
          Contributor profiles are validated from authors.json and displayed only when linked to a
          published article. Each record requires verified qualifications, role, bio, and safe
          external links.
        </p>
      </header>

      <div className="mt-10">
        {authors.length > 0 ? (
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {authors.map((author) => (
              <section key={author.id} className="border-t border-rule-strong pt-5">
                <h2 className="font-display text-xl font-medium text-ink">{author.name}</h2>
                <p className="mt-1 text-xs text-ink-muted">{author.role}</p>
                <p className="mt-1 text-xs font-medium text-ink-secondary">
                  {author.verifiedQualifications}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-ink-secondary">{author.bio}</p>
                {author.disclosures && (
                  <p className="mt-3 text-xs text-ink-muted">Disclosures: {author.disclosures}</p>
                )}
                {author.links.length > 0 && (
                  <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs">
                    {author.links.map((link) => {
                      const safeUrl = sanitizeExternalUrl(link.url);
                      if (!safeUrl) {
                        return null;
                      }
                      return (
                        <li key={safeUrl}>
                          <a
                            href={safeUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-medium text-accent hover:underline"
                          >
                            <span>{link.label}</span>
                            <ExternalLink className="h-3 w-3" aria-hidden="true" />
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </section>
            ))}
          </div>
        ) : (
          <SectionEmptyState
            heading="No contributor profiles published yet."
            description="Formulary does not populate placeholder authors, credentials, or biographies. Verified contributor profiles will appear here once articles referencing them have status set to published."
            actionLabel="Read editorial standards"
            actionPath="/editorial-standards"
            onNavigate={onNavigate}
          />
        )}
      </div>
    </div>
  );
}

export function EditorialStandardsView({ onNavigate }: NavProps) {
  return (
    <div className="mx-auto max-w-[1240px] px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <Breadcrumb label="Editorial Standards" onNavigate={onNavigate} />

      <article className="mt-6 max-w-3xl">
        <h1 className="font-display text-4xl font-medium tracking-tight text-ink sm:text-5xl">
          Editorial Standards
        </h1>
        <p className="mt-4 text-base leading-relaxed text-ink-secondary">
          This framework defines the verification, labelling, and sourcing rules enforced by
          Formulary’s file-based publishing workflow.
        </p>

        <section className="mt-10 border-t border-rule pt-8">
          <h2 className="font-display text-2xl font-medium text-ink">
            1. Separation of Content Formats
          </h2>
          <div className="mt-5 divide-y divide-rule border-y border-rule">
            {CONTENT_TYPES.map((type) => (
              <div key={type.id} className="py-5">
                <h3 className="font-display text-lg font-medium text-ink">{type.label}</h3>
                <p className="mt-1 text-sm leading-relaxed text-ink-secondary">
                  {type.description}
                </p>
                <p className="mt-1.5 text-xs text-ink-muted">{type.reviewStandard}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-10 space-y-4">
          <h2 className="font-display text-2xl font-medium text-ink">
            2. Publication Workflow &amp; References
          </h2>
          <p className="text-sm leading-relaxed text-ink-secondary">
            Articles progress through three strict statuses: <code className="font-mono text-xs">draft</code>,{' '}
            <code className="font-mono text-xs">in_review</code>, and{' '}
            <code className="font-mono text-xs">published</code>. Only validated articles with{' '}
            <code className="font-mono text-xs">published</code> status are rendered on the site or
            included in <code className="font-mono text-xs">sitemap.xml</code>. Each reference
            requires a title, publisher, safe HTTP/HTTPS URL, and ISO access date.
          </p>
        </section>

        <section className="mt-10 space-y-4">
          <h2 className="font-display text-2xl font-medium text-ink">
            3. Medical Information Disclaimer
          </h2>
          <p className="text-sm leading-relaxed text-ink-secondary">
            Formulary publishes journalistic and informational content only. Nothing published on
            this platform constitutes medical advice, diagnosis, or prescribing guidance. Readers
            should consult qualified healthcare professionals and official regulatory labelling for
            clinical decisions.
          </p>
        </section>
      </article>
    </div>
  );
}

export function CorrectionsView({
  posts,
  onNavigate,
}: NavProps & { posts: readonly HydratedArticle[] }) {
  const corrections = getCorrectionsFromPosts(posts);

  return (
    <div className="mx-auto max-w-[1240px] px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <Breadcrumb label="Corrections Log" onNavigate={onNavigate} />

      <header className="mt-6 max-w-3xl border-b border-rule pb-8">
        <h1 className="font-display text-4xl font-medium tracking-tight text-ink sm:text-5xl">
          Corrections Log &amp; Policy
        </h1>
        <p className="mt-4 text-base leading-relaxed text-ink-secondary">
          Substantive factual errors are corrected directly inside the affected article with a
          dated note describing what changed. Clarifications, updates, and retractions linked to
          published articles are aggregated chronologically below.
        </p>
      </header>

      <section aria-labelledby="correction-types-heading" className="border-b border-rule py-8">
        <h2 id="correction-types-heading" className="font-display text-xl font-medium text-ink">
          Entry Classifications
        </h2>
        <dl className="mt-5 grid grid-cols-1 gap-6 text-sm sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <dt className="font-semibold text-ink">Correction</dt>
            <dd className="mt-1 text-ink-secondary">
              Fixes a factual error affecting numbers, names, dates, citations, or conclusions.
            </dd>
          </div>
          <div>
            <dt className="font-semibold text-ink">Clarification</dt>
            <dd className="mt-1 text-ink-secondary">
              Refines phrasing where the original text was accurate but potentially ambiguous.
            </dd>
          </div>
          <div>
            <dt className="font-semibold text-ink">Update</dt>
            <dd className="mt-1 text-ink-secondary">
              Adds new material information released after initial publication.
            </dd>
          </div>
          <div>
            <dt className="font-semibold text-ink">Retraction</dt>
            <dd className="mt-1 text-ink-secondary">
              Records withdrawal of a claim or article when primary evidence no longer supports it.
            </dd>
          </div>
        </dl>
      </section>

      <section aria-labelledby="corrections-log-heading" className="mt-10">
        <div className="mb-6 flex items-baseline justify-between gap-4">
          <h2 id="corrections-log-heading" className="font-display text-2xl font-medium text-ink">
            Published Log
          </h2>
          <p className="font-mono text-xs tabular-nums text-ink-muted">
            {corrections.length} {corrections.length === 1 ? 'entry' : 'entries'}
          </p>
        </div>

        {corrections.length > 0 ? (
          <ul className="divide-y divide-rule border-y border-rule">
            {corrections.map((entry) => (
              <li key={entry.note.id} className="py-6">
                <p className="text-xs text-ink-muted">
                  <span className="font-semibold text-accent">
                    {entry.note.kind.charAt(0).toUpperCase() + entry.note.kind.slice(1)}
                  </span>
                  <span aria-hidden="true"> · </span>
                  <time dateTime={entry.note.date}>{formatPublicationDate(entry.note.date)}</time>
                  <span aria-hidden="true"> · </span>
                  <span>{SECTION_BY_SLUG[entry.category].label}</span>
                  {entry.note.affectedSection && (
                    <>
                      <span aria-hidden="true"> · </span>
                      <span>{entry.note.affectedSection}</span>
                    </>
                  )}
                </p>
                <h3 className="mt-1.5 font-display text-xl font-medium text-ink">
                  <a
                    href={`/article/${entry.articleSlug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/article/${entry.articleSlug}`);
                    }}
                    className="hover:text-accent hover:underline"
                  >
                    {entry.articleTitle}
                  </a>
                </h3>
                <p className="mt-2 text-sm text-ink-secondary">{entry.note.summary}</p>
              </li>
            ))}
          </ul>
        ) : (
          <SectionEmptyState
            heading="No published corrections recorded."
            description="No articles have been published yet, so the corrections log tied to published articles is currently empty."
            actionLabel="Return to Home"
            actionPath="/"
            onNavigate={onNavigate}
          />
        )}
      </section>
    </div>
  );
}

export function PrivacyView({ onNavigate }: NavProps) {
  return (
    <div className="mx-auto max-w-[1240px] px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <Breadcrumb label="Privacy Notice" onNavigate={onNavigate} />

      <article className="mt-6 max-w-3xl space-y-6">
        <h1 className="font-display text-4xl font-medium tracking-tight text-ink sm:text-5xl">
          Privacy Notice
        </h1>
        <p className="text-base leading-relaxed text-ink-secondary">
          Formulary operates as a file-based static publication without a custom database or backend
          user-tracking server.
        </p>
        <ul className="list-disc space-y-2.5 pl-5 text-sm leading-relaxed text-ink-secondary">
          <li>No advertising trackers, behavioral analytics scripts, or third-party ad cookies are loaded.</li>
          <li>
            When configured, the newsletter signup form submits directly to an external email
            provider defined in <code className="font-mono text-xs">src/config/site.ts</code>; no
            subscriber email addresses are stored by this site.
          </li>
          <li>Webfonts are requested from Google Fonts to render the publication typography.</li>
          <li>
            This notice should be updated with the named provider’s privacy link once an external
            newsletter URL is configured.
          </li>
        </ul>
      </article>
    </div>
  );
}

export function NotFoundView({ onNavigate, path }: NavProps & { path: string }) {
  return (
    <div className="mx-auto max-w-[1240px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div className="max-w-xl">
        <p className="font-mono text-xs tabular-nums text-ink-muted">404</p>
        <h1 className="mt-2 font-display text-4xl font-medium text-ink">Page not found</h1>
        <p className="mt-4 text-base leading-relaxed text-ink-secondary">
          No published page or article exists at <span className="font-mono text-sm">{path}</span>.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            className="inline-flex min-h-[44px] items-center bg-ink px-5 py-2.5 text-sm font-semibold text-paper hover:bg-accent"
          >
            Return home
          </a>
          <a
            href="/latest-news"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/latest-news');
            }}
            className="inline-flex min-h-[44px] items-center border border-rule-strong px-5 py-2.5 text-sm font-medium text-ink hover:border-ink"
          >
            Latest News
          </a>
        </div>
      </div>
    </div>
  );
}
