import { ExternalLink } from 'lucide-react';
import type { HydratedArticle } from '../types/editorial';
import { estimateReadingMinutes, formatPublicationDate, sanitizeExternalUrl } from '../lib/content';
import { CONTENT_TYPE_BY_ID, SECTION_BY_SLUG } from '../lib/sections';
import { EditorialImage } from './EditorialImage';

interface ArticleViewProps {
  article: HydratedArticle;
  onNavigate: (path: string) => void;
}

export function ArticleView({ article, onNavigate }: ArticleViewProps) {
  const category = SECTION_BY_SLUG[article.category];
  const contentType = CONTENT_TYPE_BY_ID[article.type];
  const readingMinutes = estimateReadingMinutes(article.body);

  const handleLinkClick = (event: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
      return;
    }
    event.preventDefault();
    onNavigate(path);
  };

  return (
    <article className="mx-auto max-w-[1240px] px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <nav aria-label="Breadcrumb" className="text-xs text-ink-muted">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <a
              href="/"
              onClick={(e) => handleLinkClick(e, '/')}
              className="hover:text-ink hover:underline"
            >
              Home
            </a>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <a
              href={category.path}
              onClick={(e) => handleLinkClick(e, category.path)}
              className="hover:text-ink hover:underline"
            >
              {category.label}
            </a>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="text-ink-secondary">
            {contentType.label}
          </li>
        </ol>
      </nav>

      <header className="mt-8 max-w-3xl border-b border-rule pb-8">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-ink-muted">
          <span className="font-semibold text-accent">{contentType.label}</span>
          <span aria-hidden="true">·</span>
          <span>{category.label}</span>
          <span aria-hidden="true">·</span>
          <time dateTime={article.publishedAt}>{formatPublicationDate(article.publishedAt)}</time>
          {article.updatedAt && (
            <>
              <span aria-hidden="true">·</span>
              <span>Updated {formatPublicationDate(article.updatedAt)}</span>
            </>
          )}
          <span aria-hidden="true">·</span>
          <span>{readingMinutes} min read</span>
        </div>

        <h1 className="mt-4 font-display text-3xl font-medium leading-tight text-ink sm:text-5xl">
          {article.title}
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-ink-secondary">{article.dek}</p>

        <div className="mt-6 text-sm text-ink-secondary">
          <p>
            By <span className="font-semibold text-ink">{article.author.name}</span>
            <span aria-hidden="true"> · </span>
            <span>{article.author.role}</span>
          </p>
          <p className="mt-1 text-xs text-ink-muted">{article.author.verifiedQualifications}</p>
          {(article.reviewedBy || article.reviewStatus) && (
            <p className="mt-2 text-xs text-ink-muted">
              {article.reviewedBy ? `Reviewed by ${article.reviewedBy}` : null}
              {article.reviewedBy && article.reviewStatus ? ' · ' : null}
              {article.reviewStatus ?? null}
            </p>
          )}
        </div>
      </header>

      {article.heroImage && (
        <div className="mt-10 max-w-4xl">
          <EditorialImage
            src={article.heroImage.src}
            alt={article.heroImage.alt}
            caption={`Credit: ${article.heroImage.credit}`}
            aspectClassName="aspect-[16/9]"
            priority
          />
        </div>
      )}

      <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="max-w-prose space-y-6 text-base leading-[1.8] text-ink lg:col-span-8">
          {article.body.map((paragraph, index) => (
            <p key={index} className={index === 0 ? 'editorial-dropcap' : undefined}>
              {paragraph}
            </p>
          ))}

          {article.corrections.length > 0 && (
            <section
              aria-labelledby="article-corrections-heading"
              className="mt-10 border border-rule bg-surface p-6"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2
                  id="article-corrections-heading"
                  className="font-display text-lg font-medium text-ink"
                >
                  Corrections &amp; Updates
                </h2>
                <a
                  href="/corrections"
                  onClick={(e) => handleLinkClick(e, '/corrections')}
                  className="text-xs font-medium text-accent hover:underline"
                >
                  Full corrections log
                </a>
              </div>
              <ul className="mt-4 divide-y divide-rule text-sm">
                {article.corrections.map((note) => (
                  <li key={note.id} className="py-3 first:pt-0 last:pb-0">
                    <p className="text-xs font-semibold text-ink-muted">
                      {note.kind.charAt(0).toUpperCase() + note.kind.slice(1)} ·{' '}
                      {formatPublicationDate(note.date)}
                      {note.affectedSection ? ` · ${note.affectedSection}` : ''}
                    </p>
                    <p className="mt-1 text-ink-secondary">{note.summary}</p>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>

        <aside className="space-y-8 border-t border-rule pt-8 lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
          <section aria-labelledby="author-box-heading">
            <h2
              id="author-box-heading"
              className="font-sans text-xs font-semibold tracking-wider text-ink-muted"
            >
              About the Author
            </h2>
            <p className="mt-2 font-display text-lg font-medium text-ink">{article.author.name}</p>
            <p className="text-xs text-ink-muted">{article.author.role}</p>
            <p className="mt-1 text-xs font-medium text-ink-secondary">
              {article.author.verifiedQualifications}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-ink-secondary">{article.author.bio}</p>
            {article.author.disclosures && (
              <p className="mt-3 text-xs leading-relaxed text-ink-muted">
                Disclosures: {article.author.disclosures}
              </p>
            )}
            {article.author.links.length > 0 && (
              <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs">
                {article.author.links.map((link) => {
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

          {article.references.length > 0 && (
            <section aria-labelledby="references-heading" className="border-t border-rule pt-6">
              <h2
                id="references-heading"
                className="font-sans text-xs font-semibold tracking-wider text-ink-muted"
              >
                References &amp; Primary Sources
              </h2>
              <ol className="mt-4 space-y-4 text-sm">
                {article.references.map((ref, idx) => {
                  const safeUrl = sanitizeExternalUrl(ref.url);
                  return (
                    <li key={`${ref.url}-${idx}`} className="flex gap-3">
                      <span className="font-mono text-xs tabular-nums text-ink-muted">
                        [{idx + 1}]
                      </span>
                      <div className="min-w-0">
                        <p className="font-medium text-ink">{ref.title}</p>
                        <p className="mt-0.5 text-xs text-ink-muted">
                          {ref.publisher}
                          {ref.identifier ? ` · ${ref.identifier}` : ''}
                          {' · '}Accessed {formatPublicationDate(ref.accessedAt)}
                        </p>
                        {safeUrl && (
                          <a
                            href={safeUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-accent hover:underline"
                          >
                            <span>View source</span>
                            <ExternalLink className="h-3 w-3" aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    </li>
                  );
                })}
              </ol>
            </section>
          )}
        </aside>
      </div>
    </article>
  );
}
