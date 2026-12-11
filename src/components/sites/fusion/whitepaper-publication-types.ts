import type { Locale } from "@/lib/i18n";

export const WHITEPAPER_TOTAL_PAGES = 24;

export interface TocSubItem {
  label: string;
  page: number;
}

export interface TocChapter {
  chapterNum: string;
  title: string;
  page: number;
  items: TocSubItem[];
}

export interface ReadingPathItem {
  role: string;
  focusPages: string;
  summary: string;
}

export interface PublicationTable {
  headers: string[];
  rows: string[][];
}

export interface SpecCardItem {
  badge?: string;
  title: string;
  detail: string;
}

export interface ProductModuleBlock {
  code: string;
  title: string;
  subtitle: string;
  paragraphs: string[];
  bullets: string[];
  figureCaption: string;
  figureAlt: string;
  figureFile: string;
  diagramCaption?: string;
  specCards: SpecCardItem[];
  calloutNote?: {
    label: string;
    text: string;
  };
}

export interface CaseStudyBlock {
  code: string;
  title: string;
  subtitle: string;
  roleTag: string;
  background: string;
  dilemmas: string[];
  harnessSolution: string;
  deliverablesContract: string;
  takeaway: string;
}

export interface PocStepItem {
  num: string;
  title: string;
  standard: string;
  evidence: string;
}

export interface WhitepaperPublicationData {
  locale: Locale;
  cover: {
    brandLabel: string;
    title: string;
    subtitle: string;
    tagline: string;
    publisherLabel: string;
    publisherValue: string;
    dateLabel: string;
    dateValue: string;
    audienceLabel: string;
    audienceValue: string;
    copyright: string;
    domainBadge: string;
  };
  toc: {
    eyebrow: string;
    title: string;
    chapters: TocChapter[];
    readingGuideTitle: string;
    readingPaths: ReadingPathItem[];
  };
  chapter1: {
    headerLabel: string;
    sec1Title: string;
    sec1Intro: string;
    evolutionTable: PublicationTable;
    sec2Title: string;
    sec2Paragraphs: string[];
    formulaLabel: string;
    formulaText: string;
    formulaBreakdown: { label: string; desc: string }[];
    page3Footnotes: string[];
    sec3Title: string;
    sec3Intro: string;
    bottlenecksTable: PublicationTable;
    sec4Title: string;
    sec4Intro: string;
    fullStackContrastBoxes: SpecCardItem[];
    sec4Takeaway: string;
    page4Footnotes: string[];
  };
  chapter2: {
    headerLabel: string;
    sec1Title: string;
    sec1Intro: string;
    portfolioTable: PublicationTable;
    sec2Title: string;
    sec2Intro: string;
    closedLoopCaption: string;
    principles: { num: string; title: string; detail: string }[];
    sec3Title: string;
    sec3Intro: string;
    domainDiagramCaption: string;
    domainLayers: SpecCardItem[];
    sec4Title: string;
    sec4Intro: string;
    fiveStatesTable: PublicationTable;
    page6Footnotes: string[];
  };
  chapter3: {
    headerLabel: string;
    sec1Title: string;
    sec1Intro: string;
    archDiagramCaption: string;
    topologyTable: PublicationTable;
    sec2Title: string;
    sec2Intro: string;
    clefSpecCards: SpecCardItem[];
    sec3Title: string;
    sec3Intro: string;
    sandboxDiagramCaption: string;
    sandboxPillars: SpecCardItem[];
    sec4Title: string;
    sec4Intro: string;
    invariantsTable: PublicationTable;
    page8Footnotes: string[];
  };
  chapter4: {
    headerLabel: string;
    sec1Title: string;
    sec1Intro: string;
    gatewayDiagramCaption: string;
    componentsTable: PublicationTable;
    sec2Title: string;
    sec2Intro: string;
    protocolCards: SpecCardItem[];
    sec3Title: string;
    sec3Intro: string;
    lyraDiagramCaption: string;
    lyraModes: SpecCardItem[];
    sec4Title: string;
    sec4Intro: string;
    settlementTable: PublicationTable;
    outboxNoticeLabel: string;
    outboxNoticeText: string;
  };
  chapter5: {
    headerLabel: string;
    modules: [
      ProductModuleBlock,
      ProductModuleBlock,
      ProductModuleBlock,
      ProductModuleBlock,
      ProductModuleBlock,
      ProductModuleBlock,
    ];
  };
  chapter6: {
    headerLabel: string;
    sec1Title: string;
    sec1Intro: string;
    archDiagramCaption: string;
    layersTable: PublicationTable;
    sec2Title: string;
    sec2Intro: string;
    securityTable: PublicationTable;
    sec3Title: string;
    sec3Intro: string;
    imDiagramCaption: string;
    imMatrixTable: PublicationTable;
    sec4Title: string;
    imRules: SpecCardItem[];
    sec5Title: string;
    sec5Intro: string;
    observabilityTable: PublicationTable;
    diagnosticSignals: SpecCardItem[];
    sec6Title: string;
    comparisonTable: PublicationTable;
    boundaries: SpecCardItem[];
  };
  chapter7: {
    headerLabel: string;
    sec1Title: string;
    sec1Intro: string;
    rolesTable: PublicationTable;
    sec2Title: string;
    sec3Title: string;
    sec4Title: string;
    cases: [
      CaseStudyBlock,
      CaseStudyBlock,
      CaseStudyBlock,
      CaseStudyBlock,
      CaseStudyBlock,
      CaseStudyBlock,
    ];
  };
  chapter8: {
    headerLabel: string;
    sec1Title: string;
    sec1Intro: string;
    prepTable: PublicationTable;
    egressWarningTitle: string;
    egressWarningText: string;
    egressChecklist: string[];
    sec2Title: string;
    sec2Intro: string;
    pocSteps: PocStepItem[];
    sec3Title: string;
    roadmapTable: PublicationTable;
  };
  closing: {
    headerLabel: string;
    eyebrow: string;
    title: string;
    paragraphs: string[];
    manifestoBox: string;
    ctaHeading: string;
    ctaLead: string;
    ctaPrimary: string;
    ctaDocs: string;
    ctaSecurity: string;
    contacts: { label: string; value: string; href?: string }[];
    backNote: string;
  };
}
