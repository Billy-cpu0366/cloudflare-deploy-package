import { serviceItems } from "@/data/consultationCopy";

export function ServiceIntro() {
  return (
    <div className="grid gap-4 lg:grid-cols-3">
      {serviceItems.map((item, index) => (
        <article
          key={item.title}
          className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm"
        >
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-amber-100 text-sm font-semibold text-amber-800">
              0{index + 1}
            </span>
            <h3 className="font-semibold text-stone-950">{item.title}</h3>
          </div>
          <p className="mt-3 text-sm leading-7 text-stone-600">
            {item.description}
          </p>
        </article>
      ))}
    </div>
  );
}
