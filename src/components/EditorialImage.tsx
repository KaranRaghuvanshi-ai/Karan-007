import { useState } from 'react';
import { BookOpen } from 'lucide-react';

interface EditorialImageProps {
  src: string;
  alt: string;
  caption?: string;
  aspectClassName?: string;
  priority?: boolean;
  className?: string;
}

export function EditorialImage({
  src,
  alt,
  caption,
  aspectClassName = 'aspect-[16/9]',
  priority = false,
  className = '',
}: EditorialImageProps) {
  const [failed, setFailed] = useState(false);

  return (
    <figure className={`m-0 ${className}`}>
      <div
        className={`relative w-full overflow-hidden border border-rule bg-surface ${aspectClassName}`}
      >
        {!failed ? (
          <img
            src={src}
            alt={alt}
            loading={priority ? 'eager' : 'lazy'}
            decoding={priority ? 'sync' : 'async'}
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className="block h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-surface px-6 text-center text-ink-muted">
            <BookOpen className="h-7 w-7 stroke-[1.5]" aria-hidden="true" />
            <span className="max-w-xs text-xs leading-relaxed">{alt}</span>
          </div>
        )}
      </div>
      {caption && (
        <figcaption className="mt-2.5 text-xs leading-relaxed text-ink-muted">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
