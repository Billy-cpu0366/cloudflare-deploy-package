"use client";

import { useMemo, useState } from "react";
import { dimensions, questions } from "@/data/questions";
import type {
  Answers,
  AssessmentStage,
  Dimension,
  ScoreValue,
} from "@/types/assessment";
import { calculateResult, hasAnsweredAllQuestions } from "@/utils/scoring";
import { ProgressBar } from "./ProgressBar";
import { QuestionCard } from "./QuestionCard";
import { ResultSummary } from "./ResultSummary";

const totalQuestions = questions.length;

export function MarriageAssessment() {
  const [stage, setStage] = useState<AssessmentStage>("home");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});

  const currentQuestion = questions[currentIndex];
  const currentDimension = dimensions.find(
    (dimension) => dimension.id === currentQuestion.dimensionId,
  ) as Dimension;
  const isLastQuestion = currentIndex === totalQuestions - 1;
  const canShowResult = hasAnsweredAllQuestions(answers);
  const result = useMemo(() => calculateResult(answers), [answers]);

  function handleStart() {
    setStage("quiz");
    setCurrentIndex(0);
  }

  function handleRestart() {
    setAnswers({});
    setCurrentIndex(0);
    setStage("home");
  }

  function handleSelect(score: ScoreValue) {
    setAnswers((previousAnswers) => ({
      ...previousAnswers,
      [currentQuestion.id]: score,
    }));
  }

  function handleNext() {
    if (isLastQuestion) {
      if (canShowResult) {
        setStage("result");
      }
      return;
    }

    setCurrentIndex((index) => index + 1);
  }

  function handlePrevious() {
    setCurrentIndex((index) => Math.max(0, index - 1));
  }

  return (
    <main className="min-h-screen overflow-x-hidden bg-[radial-gradient(circle_at_top_left,#ffe4e6,transparent_34%),linear-gradient(135deg,#fff7ed_0%,#fff1f2_48%,#f5f3ff_100%)] px-3 py-4 text-stone-900 sm:px-5 sm:py-6 lg:px-8">
      <div className="mx-auto flex min-h-[calc(100vh-2rem)] w-full max-w-6xl flex-col justify-center">
        {stage === "home" && <HomeScreen onStart={handleStart} />}

        {stage === "quiz" && (
          <div className="mx-auto w-full max-w-3xl space-y-5 sm:space-y-6">
            <ProgressBar current={currentIndex + 1} total={totalQuestions} />
            <QuestionCard
              question={currentQuestion}
              dimension={currentDimension}
              selectedScore={answers[currentQuestion.id]}
              onSelect={handleSelect}
            />
            <div className="grid gap-3 sm:grid-cols-[auto_1fr_auto] sm:items-center">
              <button
                type="button"
                onClick={handlePrevious}
                disabled={currentIndex === 0}
                className="min-h-12 w-full rounded-full border border-stone-300 bg-white px-5 font-semibold text-stone-700 transition hover:border-stone-400 hover:bg-stone-50 disabled:cursor-not-allowed disabled:opacity-45 sm:w-auto"
              >
                上一题
              </button>
              <p className="px-2 text-center text-sm leading-6 text-stone-500">
                {answers[currentQuestion.id]
                  ? "已选择，可以继续"
                  : "请选择一个最接近真实情况的选项"}
              </p>
              <button
                type="button"
                onClick={handleNext}
                disabled={
                  !answers[currentQuestion.id] ||
                  (isLastQuestion && !canShowResult)
                }
                className="min-h-12 w-full rounded-full bg-rose-500 px-5 font-semibold text-white transition hover:-translate-y-0.5 hover:bg-rose-600 focus:outline-none focus:ring-3 focus:ring-rose-200 disabled:cursor-not-allowed disabled:translate-y-0 disabled:bg-rose-300 sm:w-auto"
              >
                {isLastQuestion ? "查看结果" : "下一题"}
              </button>
            </div>
          </div>
        )}

        {stage === "result" && (
          <div className="mx-auto w-full max-w-6xl">
            <ResultSummary result={result} onRestart={handleRestart} />
          </div>
        )}
      </div>
    </main>
  );
}

function HomeScreen({ onStart }: { onStart: () => void }) {
  return (
    <section className="mx-auto w-full max-w-4xl rounded-[28px] border border-rose-100 bg-white/90 p-5 text-center shadow-2xl shadow-rose-100/70 backdrop-blur sm:p-8 lg:p-10">
      <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-rose-300 to-violet-300 text-xl text-white sm:h-14 sm:w-14 sm:text-2xl">
        心
      </div>
      <h1 className="text-balance text-3xl font-semibold tracking-normal text-stone-950 sm:text-5xl lg:text-6xl">
        婚姻情况自测
      </h1>
      <p className="mx-auto mt-4 max-w-2xl text-pretty text-sm leading-7 text-stone-600 sm:mt-6 sm:text-base sm:leading-8 lg:text-lg">
        用 25 个真实婚姻场景，帮你看见关系中沟通、情感、责任、信任和冲突循环的压力点。
      </p>
      <div className="mt-6 grid gap-3 sm:mt-8 sm:grid-cols-2 lg:grid-cols-5">
        {dimensions.map((dimension) => (
          <div
            key={dimension.id}
            className="rounded-xl border border-stone-200 bg-stone-50 px-3 py-4 text-left sm:text-center"
          >
            <p className="font-semibold text-stone-800">
              {dimension.shortLabel}
            </p>
            <p className="mt-1 text-xs leading-5 text-stone-500">
              {dimension.description}
            </p>
          </div>
        ))}
      </div>
      <button
        type="button"
        onClick={onStart}
        className="mt-8 min-h-12 w-full max-w-xs rounded-full bg-rose-500 px-8 py-3 text-base font-semibold text-white shadow-lg shadow-rose-200 transition hover:-translate-y-0.5 hover:bg-rose-600 focus:outline-none focus:ring-3 focus:ring-rose-200 sm:mt-9 sm:w-auto"
      >
        开始测试
      </button>
      <p className="mx-auto mt-5 max-w-2xl rounded-xl bg-amber-50 p-4 text-left text-sm leading-6 text-amber-900 sm:mt-6 sm:text-center">
        免责声明：结果仅供自我反思参考，不构成心理、医疗或法律建议，也不能替代专业咨询。
      </p>
    </section>
  );
}
