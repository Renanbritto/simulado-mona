export type ReadingTheme = "paper" | "sepia" | "dark";
export type ReadingFontSize = "sm" | "md" | "lg";

export interface CalloutBlock {
  variant: "info" | "tip" | "warning" | "article" | "formula";
  title: string;
  body: string;
  articles?: string[];
}

export interface ComparisonTable {
  caption?: string;
  headers: string[];
  rows: string[][];
}

export interface StudyCase {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  year?: string;
  organ?: string;
  parties?: string;
  facts: string;
  legalIssue: string;
  decision: string;
  examTakeaway: string;
  articles?: string[];
}

export interface StudySection {
  id: string;
  number: string;
  title: string;
  summary: string;
  paragraphs: string[];
  bulletPoints?: { label?: string; text: string }[];
  articles?: string[];
  callout?: CalloutBlock;
  table?: ComparisonTable;
}

export interface StudyModule {
  id: string;
  subject: "dip" | "sucessoes";
  code: string;
  title: string;
  subtitle: string;
  estimatedMinutes: number;
  pdfThemeId: PdfThemeId;
  intro: string;
  sections: StudySection[];
  cases: StudyCase[];
  quickReview: { title: string; points: string[] };
}

export interface QuizQuestion {
  id: string;
  subject: "dip" | "sucessoes";
  topic: "gatt" | "conflitos" | "partilha" | "vade";
  topicLabel: string;
  difficulty: "Básica" | "Intermediária" | "Difícil";
  statement: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
  wrongReasons?: string;
  articles?: string[];
  examTip?: string;
}

export type VadeColor = "wine" | "gold" | "sage" | "blue";

export interface VadeArticle {
  id: string;
  diploma: "Código Civil (2002)" | "CPC (2015)" | "STF / CNJ / Súmulas";
  article: string;
  title: string;
  category: string;
  color: VadeColor;
  summary: string;
  whenToUse: string;
  crossReferences: string[];
  priority: "Essencial" | "Muito Cobrado" | "Complementar";
}

export interface QuizAttempt {
  id: string;
  subject: "dip" | "sucessoes";
  modeLabel: string;
  score: number;
  total: number;
  dateIso: string;
}

export type PdfThemeId =
  | "dip-gatt"
  | "dip-conflitos"
  | "dip-completo"
  | "sucessoes-partilha"
  | "sucessoes-vade";
