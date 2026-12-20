import type {
  CategoryDefinition,
  ContentSectionSlug,
  ContentTypeDefinition,
  SectionDefinition,
  SectionSlug,
} from '../types/editorial';

export const SECTIONS: readonly SectionDefinition[] = [
  {
    slug: 'home',
    label: 'Home',
    shortLabel: 'Home',
    path: '/',
    metaTitle: 'Formulary – Pharmaceutical, Biotech & Clinical Research',
    metaDescription:
      'Independent editorial reporting and analysis across the pharmaceutical industry, drug discovery, biotechnology, clinical trials, research science, and AI in healthcare.',
    scopeSummary:
      'Formulary covers the science, industry, and clinical evidence shaping modern therapeutics—with clear separation between news, opinion, research summaries, and interviews.',
    coverageFocus: ['News reporting', 'Research summaries', 'Industry analysis', 'Practitioner interviews'],
    isContentDesk: false,
  },
  {
    slug: 'latest-news',
    label: 'Latest News',
    shortLabel: 'Latest News',
    path: '/latest-news',
    metaTitle: 'Latest News – Formulary',
    metaDescription:
      'Chronological reporting on regulatory filings, clinical readouts, biotechnology partnerships, and pharmaceutical developments.',
    scopeSummary:
      'Timely, source-verified reporting spanning regulatory actions, peer-reviewed publications, clinical milestones, and sector developments.',
    coverageFocus: ['Regulatory updates', 'Peer-reviewed releases', 'Clinical milestones', 'Market filings'],
    isContentDesk: true,
  },
  {
    slug: 'pharma-industry',
    label: 'Pharma Industry',
    shortLabel: 'Industry',
    path: '/pharma-industry',
    metaTitle: 'Pharma Industry – Formulary',
    metaDescription:
      'Coverage of pharmaceutical manufacturing, supply chains, pricing policy, commercial strategy, and regulatory affairs.',
    scopeSummary:
      'Structural reporting on global pharmaceutical operations, licensing and deal flow, manufacturing resilience, intellectual property, and healthcare policy.',
    coverageFocus: ['Manufacturing & supply chains', 'Pricing & access policy', 'Licensing & M&A', 'Regulatory affairs'],
    isContentDesk: true,
  },
  {
    slug: 'research-science',
    label: 'Research & Science',
    shortLabel: 'Science',
    path: '/research-science',
    metaTitle: 'Research & Science – Formulary',
    metaDescription:
      'Structured summaries and analysis of foundational biomedical studies, translational biology, and peer-reviewed publications.',
    scopeSummary:
      'Foundational life science reporting grounded in primary literature, preprints clearly marked as non-peer-reviewed, and methodological scrutiny.',
    coverageFocus: ['Translational biology', 'Disease mechanisms', 'Preprint evaluation', 'Methodology & reproducibility'],
    isContentDesk: true,
  },
  {
    slug: 'drug-discovery',
    label: 'Drug Discovery',
    shortLabel: 'Discovery',
    path: '/drug-discovery',
    metaTitle: 'Drug Discovery – Formulary',
    metaDescription:
      'Reporting on medicinal chemistry, target validation, screening platforms, assay design, and preclinical therapeutics.',
    scopeSummary:
      'Early-stage therapeutic engineering from target identification through lead optimization, chemistry, pharmacology, and IND-enabling work.',
    coverageFocus: ['Target validation', 'Medicinal chemistry', 'Assay & screening platforms', 'Preclinical pharmacology'],
    isContentDesk: true,
  },
  {
    slug: 'biotechnology',
    label: 'Biotechnology',
    shortLabel: 'Biotech',
    path: '/biotechnology',
    metaTitle: 'Biotechnology – Formulary',
    metaDescription:
      'In-depth coverage of biologics, gene and cell therapies, nucleic acid modalities, bioprocessing, and synthetic biology.',
    scopeSummary:
      'Scientific and operational coverage of engineered modalities, biomanufacturing scale-up, platform companies, and translational bottlenecks.',
    coverageFocus: ['Gene & cell therapies', 'Biologics & antibodies', 'RNA modalities', 'Bioprocessing'],
    isContentDesk: true,
  },
  {
    slug: 'clinical-trials',
    label: 'Clinical Trials',
    shortLabel: 'Trials',
    path: '/clinical-trials',
    metaTitle: 'Clinical Trials – Formulary',
    metaDescription:
      'Clear tracking of trial design, endpoints, safety monitoring, recruitment, and published readouts across clinical phases.',
    scopeSummary:
      'Critical coverage of trial protocols, primary and secondary endpoints, statistical context, safety signals, and registry transparency.',
    coverageFocus: ['Phase I–III readouts', 'Trial design & endpoints', 'Safety monitoring', 'Registry transparency'],
    isContentDesk: true,
  },
  {
    slug: 'ai-healthcare',
    label: 'AI & Healthcare',
    shortLabel: 'AI & Health',
    path: '/ai-healthcare',
    metaTitle: 'AI & Healthcare – Formulary',
    metaDescription:
      'Evidence-led reporting on machine learning in biology, computational chemistry, clinical decision support, and health data governance.',
    scopeSummary:
      'Pragmatic evaluation of computational tools in life sciences and care delivery—distinguishing validated benchmarks from promotional claims.',
    coverageFocus: ['Computational biology', 'Clinical decision support', 'Validation & benchmarks', 'Data governance'],
    isContentDesk: true,
  },
  {
    slug: 'interviews',
    label: 'Interviews',
    shortLabel: 'Interviews',
    path: '/interviews',
    metaTitle: 'Interviews – Formulary',
    metaDescription:
      'Attributed Q&As with investigators, clinicians, regulatory specialists, and biotechnology leaders on primary work.',
    scopeSummary:
      'Edited conversations with researchers, clinicians, policy experts, and industry practitioners, published with explicit disclosure statements.',
    coverageFocus: ['Investigator Q&As', 'Clinical perspectives', 'Regulatory dialogue', 'Industry leadership'],
    isContentDesk: true,
  },
  {
    slug: 'about',
    label: 'About',
    shortLabel: 'About',
    path: '/about',
    metaTitle: 'About – Formulary',
    metaDescription:
      'Learn about Formulary’s coverage scope, editorial structure, verification principles, and governance policies.',
    scopeSummary:
      'Formulary is built as an independent editorial platform designed for source-linked, transparently labelled journalism across pharmaceuticals and biomedical science.',
    coverageFocus: ['Editorial mandate', 'Coverage desks', 'Governance standards', 'Publication transparency'],
    isContentDesk: false,
  },
];

export const CONTENT_TYPES: readonly ContentTypeDefinition[] = [
  {
    id: 'news',
    label: 'News',
    description: 'Factual reporting on verifiable events, filings, trials, and publications.',
    reviewStandard: 'Primary-source attribution and timestamped updates.',
  },
  {
    id: 'opinion',
    label: 'Opinion',
    description: 'Signed commentary representing the author’s perspective, clearly separated from reporting.',
    reviewStandard: 'Mandatory author disclosure and conflict-of-interest notice.',
  },
  {
    id: 'research-summary',
    label: 'Research Summary',
    description: 'Structured summaries and context for peer-reviewed studies or clearly labelled preprints.',
    reviewStandard: 'Linked primary sources with publisher, URL, access date, and study limitations.',
  },
  {
    id: 'interview',
    label: 'Interview',
    description: 'Edited conversations attributed directly to named practitioners or investigators.',
    reviewStandard: 'Role verification, qualifications check, and edit transparency note.',
  },
];

export const PRIMARY_NAV_SLUGS: readonly SectionSlug[] = [
  'latest-news',
  'pharma-industry',
  'research-science',
  'clinical-trials',
  'about',
];

export const DESK_SECTIONS: readonly SectionDefinition[] = SECTIONS.filter(
  (section) => section.isContentDesk
);

export const CATEGORIES: readonly CategoryDefinition[] = DESK_SECTIONS.map((desk) => ({
  slug: desk.slug as ContentSectionSlug,
  label: desk.label,
  shortLabel: desk.shortLabel,
  path: desk.path,
  metaTitle: desk.metaTitle,
  metaDescription: desk.metaDescription,
  scopeSummary: desk.scopeSummary,
  coverageFocus: desk.coverageFocus,
}));

export const VALID_CATEGORY_SLUGS = new Set<ContentSectionSlug>(
  CATEGORIES.map((category) => category.slug)
);

export const SECTION_BY_SLUG: Record<SectionSlug, SectionDefinition> = SECTIONS.reduce(
  (acc, section) => {
    acc[section.slug] = section;
    return acc;
  },
  {} as Record<SectionSlug, SectionDefinition>
);

export const CONTENT_TYPE_BY_ID: Record<ContentTypeDefinition['id'], ContentTypeDefinition> =
  CONTENT_TYPES.reduce(
    (acc, item) => {
      acc[item.id] = item;
      return acc;
    },
    {} as Record<ContentTypeDefinition['id'], ContentTypeDefinition>
  );
