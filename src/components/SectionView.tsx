import { useState } from 'react';
import type { ContentType, HydratedArticle, SectionDefinition } from '../types/editorial';
import { CONTENT_TYPE_BY_ID, CONTENT_TYPES } from '../lib/sections';
import { filterPostsBySection, filterPostsByType } from '../lib/content';
import { ArticleCard } from './ArticleCard';
import { SectionEmptyState } from './SectionEmptyState';

interface SectionViewProps {
  section: SectionDefinition;
  posts: readonly HydratedArticle[];
  onNavigate: (path: string) => void;
}

export function SectionView({ section, posts, onNavigate }: SectionViewProps) {
  const [selectedType, setSelectedType] = useState<ContentType | 'all'>('all');

  const sectionPosts = filterPostsBySection(posts, section.slug);
  const filteredPosts = filterPostsByType(sectionPosts, selectedType);

  const handleLinkClick = (event: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
      return;
    }
    event.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="mx-auto max-w-[1240px] px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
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
          <li aria-current="page" className="font-medium text-ink">
            {section.label}
          </li>
        </ol>
      </nav>

      <header className="mt-6 border-b border-rule pb-10">
        <h1 className="font-display text-4xl font-medium tracking-tight text-ink sm:text-5xl">
          {section.label}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-secondary">
          {section.scopeSummary}
        </p>
        <p className="mt-5 text-xs text-ink-muted">
          Coverage focus:{' '}
          <span className="text-ink-secondary">{section.coverageFocus.join(' · ')}</span>
        </p>
      </header>

      {/* Interactive content-type filter bar */}
      <div className="flex flex-col gap-4 border-b border-rule py-5 sm:flex-row sm:items-center sm:justify-between">
        <div
          role="group"
          aria-label="Filter by article format"
          className="inline-flex flex-wrap items-center gap-1 bg-surface p-1"
        >
          <button
            type="button"
            onClick={() => setSelectedType('all')}
            aria-pressed={selectedType === 'all'}
            className={`min-h-[36px] px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
              selectedType === 'all'
                ? 'bg-paper text-ink shadow-sm'
                : 'text-ink-secondary hover:text-ink'
            }`}
          >
            All formats
          </button>
          {CONTENT_TYPES.map((type) => (
            <button
              key={type.id}
              type="button"
              onClick={() => setSelectedType(type.id)}
              aria-pressed={selectedType === type.id}
              className={`min-h-[36px] px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                selectedType === type.id
                  ? 'bg-paper text-ink shadow-sm'
                  : 'text-ink-secondary hover:text-ink'
              }`}
            >
              {type.label}
            </button>
          ))}
        </div>

        <p className="font-mono text-xs tabular-nums text-ink-muted">
          {filteredPosts.length} {filteredPosts.length === 1 ? 'article' : 'articles'}
        </p>
      </div>

      <div className="mt-10">
        {filteredPosts.length > 0 ? (
          <div className="grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
            {filteredPosts.map((article) => (
              <ArticleCard
                key={article.slug}
                article={article}
                variant="secondary"
                onNavigate={onNavigate}
              />
            ))}
          </div>
        ) : (
          <SectionEmptyState
            heading={`No ${section.label.toLowerCase()} entries published yet.`}
            description={
              selectedType === 'all'
                ? `Published records assigned to the ${section.label} desk will appear here automatically once added to posts.json with status set to published.`
                : `No published ${CONTENT_TYPE_BY_ID[selectedType].label.toLowerCase()} records currently match the ${section.label} desk.`
            }
            actionLabel="Return to Home"
            actionPath="/"
            onNavigate={onNavigate}
          />
        )}
      </div>
    </div>
  );
}
