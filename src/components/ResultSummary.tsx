import type { ReactNode } from "react";
import type { AssessmentResult } from "@/types/assessment";
import {
  actionCopy,
  futureImpactCopy,
  getRelationshipOverview,
} from "@/utils/resultCopy";
import { ConsultationCTA } from "./ConsultationCTA";
import { DimensionScoreCard } from "./DimensionScoreCard";

type ResultSummaryProps = {
  result: AssessmentResult;
  onRestart: () => void;
};

export function ResultSummary({ result, onRestart }: ResultSummaryProps) {
  const levelTone = getLevelTone(result.level.tone);

  return (
    <div className="space-y-5 sm:space-y-6">
      <section className="rounded-[28px] border border-rose-100 bg-white/95 p-5 shadow-xl shadow-rose-100/60 sm:p-6 lg:p-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="min-w-0">
            <p className="text-sm font-medium text-rose-600">婚姻关系自测报告</p>
            <h2 className="mt-2 text-balance text-2xl font-semibold text-stone-950 sm:text-3xl lg:text-4xl">
              {result.level.title}
            </h2>
            <p className="mt-3 max-w-2xl text-pretty text-sm leading-7 text-stone-600 sm:text-base">
              本测试不诊断婚姻，也不预测关系走向。它只是帮你把近期的关系体验拆成几个更容易看清的部分。
            </p>
          </div>
          <div
            className={`w-full rounded-2xl p-5 text-center sm:max-w-xs ${levelTone.card}`}
          >
            <p className="text-sm text-stone-600">总风险等级</p>
            <p className="mt-1 text-4xl font-semibold text-stone-950 sm:text-5xl">
              {result.totalScore}
            </p>
            <p className="mt-1 text-sm text-stone-600">
              / {result.maxScore} 分
            </p>
            <p
              className={`mt-3 inline-flex rounded-full px-3 py-1 text-sm ${levelTone.badge}`}
            >
              区间 {result.level.range}
            </p>
          </div>
        </div>
      </section>

      <ReportSection title="你的关系状态概览">
        <p className="text-sm leading-7 text-stone-600 sm:text-base sm:leading-8">
          {getRelationshipOverview(result)}
        </p>
      </ReportSection>

      <ReportSection title="五个维度风险分布">
        <div className="grid gap-4 md:grid-cols-2">
          {result.dimensionScores.map((dimensionScore) => (
            <DimensionScoreCard
              key={dimensionScore.dimension.id}
              dimensionScore={dimensionScore}
            />
          ))}
        </div>
      </ReportSection>

      <ReportSection title="你们可能卡住的地方">
        <div className="grid gap-4 md:grid-cols-2">
          {result.topDimensions.map((dimensionScore) => (
            <article
              key={dimensionScore.dimension.id}
              className="rounded-2xl border border-amber-200 bg-amber-50/70 p-4 sm:p-5"
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <h3 className="font-semibold text-stone-950">
                  {dimensionScore.dimension.label}
                </h3>
                <span className="inline-flex w-fit rounded-full bg-white px-3 py-1 text-sm font-semibold text-amber-800">
                  {dimensionScore.score}/{dimensionScore.maxScore}
                </span>
              </div>
              <p className="mt-3 text-sm leading-7 text-stone-700">
                {dimensionScore.reportCopy}
              </p>
            </article>
          ))}
        </div>
      </ReportSection>

      <section className="grid gap-4 lg:grid-cols-2">
        <ReportSection title="如果继续这样，可能会发生什么">
          <ReportList items={futureImpactCopy} markerClassName="bg-amber-400" />
        </ReportSection>
        <ReportSection title="你现在可以先做的 3 件事">
          <ReportList items={actionCopy} markerClassName="bg-rose-400" />
        </ReportSection>
      </section>

      <ConsultationCTA />

      <div className="flex justify-center">
        <button
          type="button"
          onClick={onRestart}
          className="min-h-12 w-full max-w-sm rounded-full border border-stone-300 bg-white px-8 py-3 font-semibold text-stone-700 transition hover:-translate-y-0.5 hover:bg-stone-50 focus:outline-none focus:ring-3 focus:ring-stone-200"
        >
          重新测试
        </button>
      </div>
    </div>
  );
}

function ReportSection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="rounded-[28px] border border-stone-200 bg-white/95 p-5 shadow-sm sm:p-6">
      <h2 className="text-xl font-semibold text-stone-950 sm:text-2xl">
        {title}
      </h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}

function ReportList({
  items,
  markerClassName,
}: {
  items: string[];
  markerClassName: string;
}) {
  return (
    <ul className="space-y-3 text-sm leading-7 text-stone-600">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span
            className={`mt-2.5 h-2 w-2 shrink-0 rounded-full ${markerClassName}`}
            aria-hidden="true"
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function getLevelTone(tone: AssessmentResult["level"]["tone"]) {
  if (tone === "support") {
    return {
      card: "bg-rose-100",
      badge: "bg-white/85 text-rose-800",
    };
  }

  if (tone === "strain") {
    return {
      card: "bg-amber-100",
      badge: "bg-white/85 text-amber-800",
    };
  }

  if (tone === "notice") {
    return {
      card: "bg-violet-100",
      badge: "bg-white/85 text-violet-800",
    };
  }

  return {
    card: "bg-emerald-50",
    badge: "bg-white/85 text-emerald-800",
  };
}
