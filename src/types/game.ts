export type OptionKey = 'A' | 'B' | 'C' | 'D';

export type DifficultyLevel = 'Easy' | 'Medium' | 'Hard';

export interface Question {
  questionId: string;
  caseId: string;
  category: string;
  difficulty: DifficultyLevel;
  scenario_evidence: string;
  question: string;
  optionA: string;
  optionB: string;
  optionC: string;
  optionD: string;
  correctAnswer: OptionKey;
  explanation: string;
  feedbackA: string;
  feedbackB: string;
  feedbackC: string;
  feedbackD: string;
  points: number;
}

export interface CaseMetadata {
  caseId: string;
  caseTitle: string;
  learningFocus: string;
  caseBrief: string;
}

export interface CaseVisualScene {
  caseId: string;
  codeName: string;
  locationLabel: string;
  timeStamp: string;
  shortHook: string;
  sensitiveCrisis?: boolean;
  detectiveMood: 'focused' | 'empathetic' | 'alert' | 'determined';
  detectiveBubble: string;
  hotspots: EvidenceHotspot[];
  verdictChoices: VerdictChoice[];
}

export interface EvidenceHotspot {
  id: string;
  x: number; // percentage 0-100
  y: number; // percentage 0-100
  label: string;
  tag: string;
  snippet: string;
  clueNote: string;
}

export interface VerdictChoice {
  id: string;
  title: string;
  shortDesc: string;
  ethicalScoreBonus: number;
  isRecommended: boolean;
  outcomeNote: string;
}

export interface CaseAttemptRecord {
  attemptId: string;
  caseId: string;
  caseTitle: string;
  completedAt: string;
  rawPoints: number;
  maxPoints: number;
  normalizedScore: number; // 0-100
  correctCount: number;
  totalQuestions: number;
  verdictId: string;
  verdictTitle: string;
  answers: Record<string, OptionKey>;
}

export interface DetectiveSaveState {
  detectiveName: string;
  xp: number;
  completedCases: Record<string, CaseAttemptRecord>;
  history: CaseAttemptRecord[];
}

export type GameStage =
  | 'HQ'
  | 'BRIEFING'
  | 'EVIDENCE'
  | 'ANALYZE'
  | 'DECISION'
  | 'REPORT'
  | 'PROFILE';
