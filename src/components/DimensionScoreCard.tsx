import type { DimensionScore } from "@/types/assessment";

type DimensionScoreCardProps = {
  dimensionScore: DimensionScore;
};

export function DimensionScoreCard({
  dimensionScore,
}: DimensionScoreCardProps) {
  const riskStyle = getRiskStyle(dimensionScore.percent);

  return (
    <article
      className={`rounded-2xl border bg-white p-4 shadow-sm sm:p-5 ${riskStyle.border}`}
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <h3 className="font-semibold text-stone-900">
            {dimensionScore.dimension.label}
          </h3>
          <p className="mt-1 text-sm leading-6 text-stone-500">
            {dimensionScore.dimension.description}
          </p>
        </div>
        <div
          className={`inline-flex w-fit shrink-0 rounded-full px-3 py-1 text-sm font-semibold ${riskStyle.badge}`}
        >
          {dimensionScore.score}/{dimensionScore.maxScore}
        </div>
      </div>
      <div className="mt-4 h-3 overflow-hidden rounded-full bg-stone-100">
        <div
          className={`h-full rounded-full ${riskStyle.bar}`}
          style={{ width: `${dimensionScore.percent}%` }}
        />
      </div>
      <p className="mt-4 text-sm leading-6 text-stone-600">
        {dimensionScore.advice}
      </p>
    </article>
  );
}

function getRiskStyle(percent: number) {
  if (percent >= 80) {
    return {
      border: "border-rose-200",
      badge: "bg-rose-100 text-rose-800",
      bar: "bg-rose-500",
    };
  }

  if (percent >= 60) {
    return {
      border: "border-amber-200",
      badge: "bg-amber-100 text-amber-800",
      bar: "bg-amber-500",
    };
  }

  return {
    border: "border-stone-200",
    badge: "bg-violet-50 text-violet-700",
    bar: "bg-violet-400",
  };
}
