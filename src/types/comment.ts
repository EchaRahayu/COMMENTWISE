export type CommentCategoryId =
  | 'positif'
  | 'kritik_konstruktif'
  | 'perlu_diperhalus'
  | 'komentar_kasar'
  | 'perundungan_ancaman';

export type RiskLevel = 'aman' | 'waspada' | 'tinggi' | 'kritis';

export type RewriteTone = 'empatik' | 'konstruktif' | 'netral';

export type RewriteTopic =
  | 'Karya & Desain'
  | 'Perbedaan Pendapat'
  | 'Media Sosial'
  | 'Kelompok & Tugas'
  | 'Sarkasme & Candaan'
  | 'Privasi & Konflik';

export interface CommentCategoryMeta {
  id: CommentCategoryId;
  name: string;
  shortLabel: string;
  riskLevel: RiskLevel;
  description: string;
  example: string;
  guidance: string;
}

export interface DetectedSignal {
  id: string;
  label: string;
  severity: RiskLevel;
  matchedTerms: string[];
  reason: string;
}

export interface CommentAnalysisResult {
  originalComment: string;
  categoryId: CommentCategoryId;
  categoryName: string;
  riskLevel: RiskLevel;
  ethicsScore: number; // 0 - 100
  summary: string;
  whyNeedsImprovement: string[];
  detectedSignals: DetectedSignal[];
  suggestedRewrites: Record<RewriteTone, string>;
  tips: string[];
  isMixedFeedback: boolean;
}

export interface QuickTestComment {
  id: string;
  label: string;
  expectedCategory: CommentCategoryId;
  text: string;
}

export interface RewriteExample {
  id: string;
  topic: RewriteTopic;
  categoryId: CommentCategoryId;
  categoryLabel: string;
  original: string;
  improved: string;
  alternativeImproved: string;
  whyProblematic: string;
  whatChanged: string[];
  ethicsPrinciple: string;
}

export interface RuleRewriteResult {
  original: string;
  rewritten: Record<RewriteTone, string>;
  analysis: CommentAnalysisResult;
  changesApplied: string[];
  needsRewrite: boolean;
}
