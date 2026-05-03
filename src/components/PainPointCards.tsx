import { painPointCards } from "@/data/consultationCopy";

export function PainPointCards() {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      {painPointCards.map((card) => (
        <article
          key={card.title}
          className="rounded-2xl border border-rose-100 bg-gradient-to-br from-white to-rose-50 p-5 shadow-sm"
        >
          <div className="flex items-center gap-3">
            <span
              className="flex h-9 w-9 items-center justify-center rounded-full bg-rose-100 text-sm font-semibold text-rose-700"
              aria-hidden="true"
            >
              {card.title.slice(0, 2)}
            </span>
            <h3 className="font-semibold text-stone-950">{card.title}</h3>
          </div>
          <p className="mt-3 text-sm leading-7 text-stone-600">
            {card.description}
          </p>
        </article>
      ))}
    </div>
  );
}
