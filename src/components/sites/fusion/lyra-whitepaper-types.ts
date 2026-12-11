import type { Locale } from "@/lib/i18n";
import type {
  CaseStudyBlock,
  PocStepItem,
  PublicationTable,
  ReadingPathItem,
  SpecCardItem,
  TocChapter,
} from "./whitepaper-publication-types";

export const LYRA_WHITEPAPER_TOTAL_PAGES = 16;

export interface LyraConsoleFigureBlock {
  title: string;
  subtitle?: string;
  paragraphs: string[];
  figureFile: string;
  figureAlt: string;
  figureCaption: string;
  specCards: SpecCardItem[];
}

export interface LyraWhitepaperData {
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
    chaosTable: PublicationTable;
    sec2Title: string;
    sec2Intro: string;
    positioningFormulaLabel: string;
    positioningFormulaText: string;
    principles: { num: string; title: string; detail: string }[];
    sec3Title: string;
    sec3Intro: string;
    comparisonTable: PublicationTable;
    sec4Title: string;
    sec4Intro: string;
    overviewFigure: LyraConsoleFigureBlock;
    page3Footnotes: string[];
  };
  chapter2: {
    headerLabel: string;
    sec1Title: string;
    sec1Intro: string;
    archDiagramCaption: string;
    componentsTable: PublicationTable;
    sec2Title: string;
    sec2Intro: string;
    trustCards: SpecCardItem[];
    sec3Title: string;
    sec3Intro: string;
    providersTable: PublicationTable;
    sec4Title: string;
    sec4Intro: string;
    providersFigure: LyraConsoleFigureBlock;
    page5Footnotes: string[];
  };
  chapter3: {
    headerLabel: string;
    sec1Title: string;
    sec1Intro: string;
    translationTable: PublicationTable;
    sec2Title: string;
    sec2Intro: string;
    catalogTable: PublicationTable;
    sec3Title: string;
    sec3Intro: string;
    cacheTierCards: SpecCardItem[];
    sec4Title: string;
    sec4Intro: string;
    catalogFigure: LyraConsoleFigureBlock;
    page7Footnotes: string[];
  };
  chapter4: {
    headerLabel: string;
    sec1Title: string;
    sec1Intro: string;
    lyraDiagramCaption: string;
    orchestrationBenefitsTable: PublicationTable;
    sec2Title: string;
    sec2Intro: string;
    modesCards: SpecCardItem[];
    sec3Title: string;
    sec3Intro: string;
    outboxNoticeLabel: string;
    outboxNoticeText: string;
    outboxSpecs: SpecCardItem[];
    sec4Title: string;
    sec4Intro: string;
    lyraFigure: LyraConsoleFigureBlock;
  };
  chapter5: {
    headerLabel: string;
    sec1Title: string;
    sec1Intro: string;
    settlementTable: PublicationTable;
    sec2Title: string;
    sec2Intro: string;
    keysFigure: LyraConsoleFigureBlock;
    sec3Title: string;
    sec3Intro: string;
    billingFigure: LyraConsoleFigureBlock;
    sec4Title: string;
    sec4Intro: string;
    tokenIsolationTable: PublicationTable;
    oidcCards: SpecCardItem[];
  };
  chapter6: {
    headerLabel: string;
    sec1Title: string;
    sec1Intro: string;
    sec2Title: string;
    sec2Intro: string;
    cases: [CaseStudyBlock, CaseStudyBlock, CaseStudyBlock, CaseStudyBlock];
    sec3Title: string;
    sec3Intro: string;
    deploymentOptionsTable: PublicationTable;
    roadmapTable: PublicationTable;
    sec4Title: string;
    sec4Intro: string;
    pocSteps: PocStepItem[];
  };
  closing: {
    headerLabel: string;
    eyebrow: string;
    title: string;
    sec5Title: string;
    boundaries: SpecCardItem[];
    paragraphs: string[];
    manifestoBox: string;
    ctaHeading: string;
    ctaLead: string;
    ctaPrimary: string;
    ctaDocs: string;
    ctaFullWhitepaper: string;
    contacts: { label: string; value: string; href?: string }[];
    backNote: string;
  };
}
