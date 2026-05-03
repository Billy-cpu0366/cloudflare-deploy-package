export type DimensionId =
  | "communication"
  | "intimacy"
  | "responsibility"
  | "trust"
  | "conflict";

export type ScoreValue = 1 | 2 | 3 | 4 | 5;

export type AssessmentStage = "home" | "quiz" | "result";

export type Dimension = {
  id: DimensionId;
  label: string;
  shortLabel: string;
  description: string;
};

export type Question = {
  id: string;
  dimensionId: DimensionId;
  text: string;
};

export type Answers = Record<string, ScoreValue>;

export type DimensionScore = {
  dimension: Dimension;
  score: number;
  maxScore: number;
  percent: number;
  advice: string;
  reportCopy: string;
};

export type ResultLevel = {
  title: string;
  range: string;
  description: string;
  tone: "stable" | "notice" | "strain" | "support";
};

export type AssessmentResult = {
  totalScore: number;
  maxScore: number;
  level: ResultLevel;
  dimensionScores: DimensionScore[];
  topDimensions: DimensionScore[];
};
