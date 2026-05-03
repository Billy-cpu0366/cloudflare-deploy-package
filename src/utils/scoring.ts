import { dimensionAdvice, dimensions, questions } from "@/data/questions";
import { getDimensionReportCopy, getResultLevel } from "@/utils/resultCopy";
import type { Answers, AssessmentResult } from "@/types/assessment";

export function calculateResult(answers: Answers): AssessmentResult {
  const totalScore = questions.reduce(
    (sum, question) => sum + (answers[question.id] ?? 0),
    0,
  );

  const dimensionScores = dimensions.map((dimension) => {
    const dimensionQuestions = questions.filter(
      (question) => question.dimensionId === dimension.id,
    );
    const score = dimensionQuestions.reduce(
      (sum, question) => sum + (answers[question.id] ?? 0),
      0,
    );
    const maxScore = dimensionQuestions.length * 5;

    return {
      dimension,
      score,
      maxScore,
      percent: Math.round((score / maxScore) * 100),
      advice: dimensionAdvice[dimension.id],
      reportCopy: getDimensionReportCopy(dimension.id),
    };
  });

  const topDimensions = [...dimensionScores]
    .sort((left, right) => right.score - left.score)
    .slice(0, 2);

  return {
    totalScore,
    maxScore: questions.length * 5,
    level: getResultLevel(totalScore),
    dimensionScores,
    topDimensions,
  };
}

export function hasAnsweredAllQuestions(answers: Answers): boolean {
  return questions.every((question) => answers[question.id] !== undefined);
}
