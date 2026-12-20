import { useState } from 'react';
import { NEWSLETTER_FORM_ACTION_URL, NEWSLETTER_PROVIDER_NAME } from '../config/site';
import { sanitizeExternalUrl } from '../lib/content';

interface NewsletterSignupProps {
  onNavigate: (path: string) => void;
}

export function NewsletterSignup({ onNavigate }: NewsletterSignupProps) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);

  const safeActionUrl = sanitizeExternalUrl(NEWSLETTER_FORM_ACTION_URL);
  const isConfigured = safeActionUrl !== null;

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    if (!isConfigured) {
      event.preventDefault();
      return;
    }
    const trimmed = email.trim();
    if (!trimmed || !trimmed.includes('@')) {
      event.preventDefault();
      setError('Please enter a valid email address.');
      return;
    }
    setError(null);
  };

  const handlePrivacyClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
      return;
    }
    event.preventDefault();
    onNavigate('/privacy');
  };

  return (
    <section
      aria-labelledby="newsletter-heading"
      className="border-b border-rule pb-12 mb-12"
    >
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-6">
          <h2 id="newsletter-heading" className="font-display text-2xl font-medium text-ink">
            Editorial Briefing
          </h2>
          <p className="mt-2 max-w-lg text-sm leading-relaxed text-ink-secondary">
            Receive periodic updates when new source-linked reporting is published across
            Formulary’s desks. Delivered directly through {NEWSLETTER_PROVIDER_NAME} with no custom
            backend tracking.
          </p>
        </div>

        <div className="lg:col-span-6">
          {isConfigured ? (
            <form
              action={safeActionUrl}
              method="post"
              target="_blank"
              rel="noopener noreferrer"
              onSubmit={handleSubmit}
              className="flex flex-col gap-3 sm:flex-row sm:items-start"
              noValidate
            >
              <div className="flex-1">
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="newsletter-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) {
                      setError(null);
                    }
                  }}
                  placeholder="Enter your email address"
                  aria-invalid={error ? 'true' : undefined}
                  aria-describedby={error ? 'newsletter-error' : 'newsletter-note'}
                  className="min-h-[44px] w-full border border-rule-strong bg-paper px-3.5 py-2 text-sm text-ink placeholder:text-ink-muted focus:border-accent"
                />
                {error && (
                  <p id="newsletter-error" role="alert" className="mt-1.5 text-xs text-red-700">
                    {error}
                  </p>
                )}
              </div>
              <button
                type="submit"
                className="min-h-[44px] bg-ink px-5 py-2.5 text-sm font-semibold text-paper whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-accent"
              >
                Subscribe
              </button>
            </form>
          ) : (
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="flex-1">
                <label htmlFor="newsletter-email-disabled" className="sr-only">
                  Email address
                </label>
                <input
                  id="newsletter-email-disabled"
                  type="email"
                  disabled
                  placeholder="External provider not yet configured"
                  aria-describedby="newsletter-note"
                  className="min-h-[44px] w-full cursor-not-allowed border border-rule bg-paper/70 px-3.5 py-2 text-sm text-ink-muted placeholder:text-ink-muted"
                />
              </div>
              <button
                type="button"
                disabled
                className="min-h-[44px] cursor-not-allowed border border-rule bg-paper px-5 py-2.5 text-sm font-medium text-ink-muted whitespace-nowrap shrink-0"
              >
                Unavailable
              </button>
            </div>
          )}

          <p id="newsletter-note" className="mt-2.5 text-xs leading-relaxed text-ink-muted">
            {isConfigured ? (
              <>
                Submits directly to our external email provider. See our{' '}
                <a
                  href="/privacy"
                  onClick={handlePrivacyClick}
                  className="underline decoration-rule-strong underline-offset-2 hover:text-ink"
                >
                  Privacy Notice
                </a>
                .
              </>
            ) : (
              <>
                Set <code className="font-mono text-[11px]">NEWSLETTER_FORM_ACTION_URL</code> in{' '}
                <code className="font-mono text-[11px]">src/config/site.ts</code> to enable
                external signups. See our{' '}
                <a
                  href="/privacy"
                  onClick={handlePrivacyClick}
                  className="underline decoration-rule-strong underline-offset-2 hover:text-ink"
                >
                  Privacy Notice
                </a>
                .
              </>
            )}
          </p>
        </div>
      </div>
    </section>
  );
}
