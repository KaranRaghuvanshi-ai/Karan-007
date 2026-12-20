export type SectionSlug =
  | 'home'
  | 'latest-news'
  | 'pharma-industry'
  | 'research-science'
  | 'drug-discovery'
  | 'biotechnology'
  | 'clinical-trials'
  | 'ai-healthcare'
  | 'interviews'
  | 'about';

export type ContentSectionSlug = Exclude<SectionSlug, 'home' | 'about'>;

export type ContentType = 'news' | 'opinion' | 'research-summary' | 'interview';

export type PublicationStatus = 'draft' | 'in_review' | 'published';

export interface ReferenceRecord {
  title: string;
  publisher: string;
  url: string;
  accessedAt: string;
  identifier?: string;
}

export interface AuthorLink {
  label: string;
  url: string;
}

export interface AuthorProfile {
  id: string;
  name: string;
  role: string;
  verifiedQualifications: string;
  bio: string;
  links: AuthorLink[];
  disclosures?: string;
}

export interface HeroImage {
  src: string;
  alt: string;
  credit: string;
}

export interface CorrectionNote {
  id: string;
  date: string;
  summary: string;
  kind: 'correction' | 'clarification' | 'update' | 'retraction';
  affectedSection?: string;
}

export interface ArticleRecord {
  title: string;
  slug: string;
  dek: string;
  category: ContentSectionSlug;
  type: ContentType;
  authorId: string;
  publishedAt: string;
  updatedAt?: string;
  heroImage?: HeroImage;
  body: string[];
  references: ReferenceRecord[];
  status: PublicationStatus;
  reviewedBy?: string;
  reviewStatus?: string;
  corrections: CorrectionNote[];
  tags: string[];
}

export interface HydratedArticle extends ArticleRecord {
  author: AuthorProfile;
}

export interface CategoryDefinition {
  slug: ContentSectionSlug;
  label: string;
  shortLabel: string;
  path: string;
  metaTitle: string;
  metaDescription: string;
  scopeSummary: string;
  coverageFocus: string[];
}

export interface SectionDefinition {
  slug: SectionSlug;
  label: string;
  shortLabel: string;
  path: string;
  metaTitle: string;
  metaDescription: string;
  scopeSummary: string;
  coverageFocus: string[];
  isContentDesk: boolean;
}

export interface ContentTypeDefinition {
  id: ContentType;
  label: string;
  description: string;
  reviewStandard: string;
}

export interface ValidationIssue {
  entity: 'article' | 'author' | 'category' | 'reference';
  identifier: string;
  message: string;
}
