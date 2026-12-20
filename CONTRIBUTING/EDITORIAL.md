# Formulary Editorial Contribution Guide

Formulary uses a file-based publishing workflow with strict load-time validation. There is no database or custom backend. Only validated articles with `status: "published"` are displayed on the site or emitted into `public/sitemap.xml`.

## Files You Edit

- **`src/data/authors.json`** — Registry of verified contributors.
- **`src/data/posts.json`** — Array of article records (`draft`, `in_review`, or `published`).
- **`src/config/site.ts`** — Single configuration point for `NEWSLETTER_FORM_ACTION_URL` and optional `DEFAULT_SITE_URL`.

Never add placeholder authors, fabricated citations, synthetic dates, or unverified medical claims.

## 1. Register an Author First

Every article’s `authorId` must match an entry in `src/data/authors.json`.

Required author fields:
- `id`: unique lowercase slug (`^[a-z0-9]+(?:-[a-z0-9]+)*$`)
- `name`: full attributed name
- `role`: editorial role or title
- `verifiedQualifications`: plain-text summary of verified qualifications
- `bio`: factual short biography
- `links`: array of `{ "label": string, "url": "https://..." }` (only `http:` / `https:` allowed)
- `disclosures` *(optional)*: conflict-of-interest statement

## 2. Add or Update an Article

Add an entry to `src/data/posts.json` with all required fields:
- `title`: non-empty headline
- `slug`: unique lowercase URL slug (`^[a-z0-9]+(?:-[a-z0-9]+)*$`)
- `dek`: concise one-to-two sentence summary
- `category`: one of `latest-news`, `pharma-industry`, `research-science`, `drug-discovery`, `biotechnology`, `clinical-trials`, `ai-healthcare`, `interviews`
- `type`: one of `news`, `opinion`, `research-summary`, `interview`
- `authorId`: must exist in `src/data/authors.json`
- `publishedAt`: valid ISO 8601 date (e.g. `2026-04-15` or `2026-04-15T09:00:00Z`)
- `updatedAt` *(optional)*: valid ISO 8601 date on or after `publishedAt`
- `heroImage` *(optional)*: if provided, **all three** fields are required: `src` (root-relative `/...` or `https://...`), `alt`, and `credit`
- `body`: non-empty array of plain-text paragraph strings (raw HTML is never interpreted)
- `references`: array of `{ "title", "publisher", "url", "accessedAt", "identifier?" }` (safe `http:` / `https:` URLs and valid ISO `accessedAt` required)
- `status`: `draft` | `in_review` | `published`
- `reviewedBy` *(optional)*: reviewer name/role
- `reviewStatus` *(optional)*: short editorial verification note
- `corrections`: array of `{ "id", "date", "kind", "summary", "affectedSection?" }` where `kind` is `correction` | `clarification` | `update` | `retraction`
- `tags`: array of strings

### Workflow
1. Add new pieces with `"status": "draft"` so they stay hidden from the public site and sitemap.
2. Move to `"status": "in_review"` during editorial/scientific review and record `reviewedBy` and `reviewStatus`.
3. Only set `"status": "published"` after verifying every source URL, access date, image credit, and disclosure.

## 3. Record a Correction

Do not silently overwrite factual errors in published articles. Append an entry to the article’s `corrections` array and update `updatedAt`. It will appear both on the article page and on `/corrections`.

## 4. Validate Before Publishing

Run the unit tests, type check, and sitemap generator:

```bash
npx --yes tsx --test src/lib/content.test.ts
npm run lint
npm run generate:sitemap
```

`npm run build` runs `generate:sitemap` automatically via `prebuild` so `public/sitemap.xml` always reflects only validated `published` articles.

## 5. Configure External Newsletter Signup

Set `NEWSLETTER_FORM_ACTION_URL` in `src/config/site.ts` to an external provider’s `https://` form endpoint (for example, Buttondown, Mailchimp, Kit, or Substack). While empty, the signup form remains safely disabled with no mock submission. Update the Privacy Notice (`/privacy`) with the provider’s name and policy link when enabled.
