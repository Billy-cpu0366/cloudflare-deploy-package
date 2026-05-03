import type { Dimension, Question, ScoreValue } from "@/types/assessment";

type QuestionCardProps = {
  question: Question;
  dimension: Dimension;
  selectedScore?: ScoreValue;
  onSelect: (score: ScoreValue) => void;
};

const scaleOptions: Array<{ value: ScoreValue; label: string }> = [
  { value: 1, label: "从不这样" },
  { value: 2, label: "偶尔这样" },
  { value: 3, label: "有时这样" },
  { value: 4, label: "经常这样" },
  { value: 5, label: "几乎一直这样" },
];

export function QuestionCard({
  question,
  dimension,
  selectedScore,
  onSelect,
}: QuestionCardProps) {
  return (
    <section className="rounded-[28px] border border-rose-100 bg-white/90 p-4 shadow-xl shadow-rose-100/60 backdrop-blur sm:p-6 lg:p-8">
      <div className="mb-5 inline-flex rounded-full bg-violet-50 px-4 py-2 text-sm font-medium text-violet-700">
        {dimension.label}
      </div>
      <h2 className="text-pretty text-xl font-semibold leading-8 text-stone-900 sm:text-2xl sm:leading-9 lg:text-3xl">
        {question.text}
      </h2>
      <p className="mt-3 text-sm leading-6 text-stone-500">
        请根据最近一段时间的真实体验选择。分数越高，代表这种情况出现得越频繁。
      </p>

      <div className="mt-6 grid gap-3 sm:mt-8">
        {scaleOptions.map((option) => {
          const isSelected = selectedScore === option.value;

          return (
            <button
              key={option.value}
              type="button"
              onClick={() => onSelect(option.value)}
              className={`flex min-h-14 items-center gap-3 rounded-xl border px-4 py-3 text-left transition hover:-translate-y-0.5 hover:border-rose-300 hover:bg-rose-50 focus:outline-none focus:ring-3 focus:ring-rose-200 sm:justify-between ${
                isSelected
                  ? "border-rose-400 bg-rose-100 text-rose-950 shadow-md shadow-rose-100"
                  : "border-stone-200 bg-white text-stone-700"
              }`}
              aria-pressed={isSelected}
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-sm font-semibold text-rose-600 shadow-sm">
                {option.value}
              </span>
              <span className="min-w-0 flex-1 text-sm font-medium leading-6 sm:text-base">
                {option.label}
              </span>
              <span
                className={`ml-auto h-3 w-3 shrink-0 rounded-full ${
                  isSelected ? "bg-rose-500" : "bg-stone-200"
                }`}
                aria-hidden="true"
              />
            </button>
          );
        })}
      </div>
    </section>
  );
}
