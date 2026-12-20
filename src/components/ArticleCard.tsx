import type { HydratedArticle } from '../types/editorial';
import { CONTENT_TYPE_BY_ID, SECTION_BY_SLUG } from '../lib/sections';
import { estimateReadingMinutes, formatPublicationDate } from '../lib/content';
import { EditorialImage } from './EditorialImage';

interface ArticleCardProps {
  article: HydratedArticle;
  variant: 'lead' | 'secondary' | 'compact';
  onNavigate: (path: string) => void;
}

export function ArticleCard({ article, variant, onNavigate }: ArticleCardProps) {
  const category = SECTION_BY_SLUG[article.category];
  const contentType = CONTENT_TYPE_BY_ID[article.type];
  const readMinutes = estimateReadingMinutes(article.body);
  const articlePath = `/article/${article.slug}`;

  const handleClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
      return;
    }
    event.preventDefault();
    onNavigate(articlePath);
  };

  if (variant === 'compact') {
    return (
      <article className="py-5 first:pt-0">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-ink-muted">
          <span className="font-medium text-accent">{contentType.label}</span>
          <span aria-hidden="true">·</span>
          <span>{category.label}</span>
          <span aria-hidden="true">·</span>
          <time dateTime={article.publishedAt}>{formatPublicationDate(article.publishedAt)}</time>
        </div>
        <h3 className="mt-1.5 font-display text-lg font-medium leading-snug text-ink">
          <a href={articlePath} onClick={handleClick} className="hover:text-accent hover:underline">
            {article.title}
          </a>
        </h3>
        <p className="mt-1 text-xs text-ink-secondary">
          {article.author.name}
          <span aria-hidden="true"> · </span>
          {readMinutes} min read
        </p>
      </article>
    );
  }

  if (variant === 'lead') {
    return (
      <article className="flex flex-col gap-5">
        {article.heroImage && (
          <EditorialImage
            src={article.heroImage.src}
            alt={article.heroImage.alt}
            caption={`Credit: ${article.heroImage.credit}`}
            aspectClassName="aspect-[16/9]"
            priority
          />
        )}
        <div>
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-ink-muted">
            <span className="font-semibold text-accent">{contentType.label}</span>
            <span aria-hidden="true">·</span>
            <span>{category.label}</span>
            <span aria-hidden="true">·</span>
            <time dateTime={article.publishedAt}>
              {formatPublicationDate(article.publishedAt)}
            </time>
          </div>
          <h2 className="mt-2.5 font-display text-3xl font-medium leading-tight text-ink sm:text-4xl">
            <a href={articlePath} onClick={handleClick} className="hover:text-accent">
              {article.title}
            </a>
          </h2>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink-secondary">
            {article.dek}
          </p>
          <p className="mt-4 text-xs text-ink-muted">
            By <span className="font-medium text-ink">{article.author.name}</span>
            <span aria-hidden="true"> · </span>
            {readMinutes} min read
          </p>
        </div>
      </article>
    );
  }

  return (
    <article className="flex flex-col gap-3">
      {article.heroImage && (
        <EditorialImage
          src={article.heroImage.src}
          alt={article.heroImage.alt}
          caption={`Credit: ${article.heroImage.credit}`}
          aspectClassName="aspect-[4/3]"
        />
      )}
      <div>
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-ink-muted">
          <span className="font-medium text-accent">{contentType.label}</span>
          <span aria-hidden="true">·</span>
          <span>{category.label}</span>
        </div>
        <h3 className="mt-1.5 font-display text-xl font-medium leading-snug text-ink">
          <a href={articlePath} onClick={handleClick} className="hover:text-accent">
            {article.title}
          </a>
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-ink-secondary">{article.dek}</p>
        <p className="mt-3 text-xs text-ink-muted">
          {article.author.name}
          <span aria-hidden="true"> · </span>
          <time dateTime={article.publishedAt}>{formatPublicationDate(article.publishedAt)}</time>
        </p>
      </div>
    </article>
  );
}
