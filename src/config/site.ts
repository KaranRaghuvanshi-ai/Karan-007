/**
 * Single configuration point for Formulary's external integrations and site URL.
 * No custom backend or database is used.
 */

/**
 * External newsletter provider form action URL (e.g. Buttondown, Mailchimp, Kit, or Substack).
 * Leave empty to keep signup disabled until a real provider endpoint is configured.
 * Only http:// or https:// URLs are permitted at runtime.
 */
export const NEWSLETTER_FORM_ACTION_URL = '';

/**
 * Human-readable provider label displayed in the privacy note beside the signup form.
 */
export const NEWSLETTER_PROVIDER_NAME = 'our configured external email provider';

/**
 * Optional canonical base origin used when generating /public/sitemap.xml.
 * When empty, sitemap <loc> entries remain root-relative paths.
 */
export const DEFAULT_SITE_URL = '';
