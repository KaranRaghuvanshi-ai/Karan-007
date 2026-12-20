interface SectionEmptyStateProps {
  heading: string;
  description: string;
  actionLabel?: string;
  actionPath?: string;
  onNavigate?: (path: string) => void;
}

export function SectionEmptyState({
  heading,
  description,
  actionLabel,
  actionPath,
  onNavigate,
}: SectionEmptyStateProps) {
  const handleClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (!actionPath || !onNavigate) {
      return;
    }
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
      return;
    }
    event.preventDefault();
    onNavigate(actionPath);
  };

  return (
    <div className="border border-rule bg-surface px-6 py-12 sm:px-10 sm:py-14">
      <div className="max-w-xl">
        <p className="text-xs font-semibold tracking-wider text-accent">
          Awaiting publication
        </p>
        <h2 className="mt-2.5 font-display text-2xl font-medium text-ink">{heading}</h2>
        <p className="mt-3 text-sm leading-relaxed text-ink-secondary">{description}</p>
        {actionLabel && actionPath && onNavigate && (
          <div className="mt-6">
            <a
              href={actionPath}
              onClick={handleClick}
              className="inline-flex min-h-[40px] items-center border border-ink bg-paper px-4 py-2 text-xs font-semibold text-ink transition-colors duration-150 hover:bg-ink hover:text-paper"
            >
              {actionLabel}
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
