import { CONSULTATION_LINK } from "@/config/site";
import {
  bottomDisclaimer,
  ctaIntro,
  ctaVariants,
  empathySection,
  suitablePeople,
  trustSection,
} from "@/data/consultationCopy";
import { PainPointCards } from "./PainPointCards";
import { ServiceIntro } from "./ServiceIntro";

export function ConsultationCTA() {
  return (
    <section className="space-y-5 sm:space-y-6">
      <BlockSection
        title={empathySection.title}
        subtitle="共情引导"
        tone="rose"
      >
        <div className="space-y-4 text-sm leading-7 text-stone-600 sm:text-base sm:leading-8">
          {empathySection.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </BlockSection>

      <BlockSection
        title="如果你现在也有这些感受，可以先来和我聊聊"
        subtitle="痛点唤醒"
        tone="amber"
      >
        <PainPointCards />
      </BlockSection>

      <BlockSection
        title="一次婚姻关系梳理，可以帮你看清这 3 件事"
        subtitle="咨询服务介绍"
        tone="stone"
      >
        <ServiceIntro />
      </BlockSection>

      <BlockSection
        title={suitablePeople.title}
        subtitle="适合咨询的人群"
        tone="emerald"
      >
        <ul className="grid gap-3 md:grid-cols-2">
          {suitablePeople.items.map((item) => (
            <li
              key={item}
              className="flex gap-3 rounded-2xl border border-emerald-100 bg-emerald-50/70 p-4 text-sm leading-7 text-stone-700"
            >
              <span
                className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-emerald-500"
                aria-hidden="true"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </BlockSection>

      <section className="rounded-[28px] border border-violet-100 bg-gradient-to-br from-white via-rose-50/50 to-violet-50 p-5 shadow-xl shadow-rose-100/40 sm:p-6 lg:p-8">
        <p className="text-sm font-medium text-violet-700">咨询引导营销区</p>
        <p className="mt-3 text-pretty text-base font-semibold leading-7 text-stone-950 sm:text-lg sm:leading-8 lg:text-xl">
          {ctaIntro.kicker}
        </p>
        <h2 className="mt-3 text-balance text-2xl font-semibold text-stone-950 sm:text-3xl">
          {ctaIntro.title}
        </h2>
        <p className="mt-4 max-w-3xl text-sm leading-7 text-stone-600 sm:text-base sm:leading-8">
          {ctaIntro.body}
        </p>

        <div className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {ctaIntro.buttons.map((label, index) => (
            <a
              key={label}
              href={CONSULTATION_LINK}
              className={`flex min-h-12 items-center justify-center rounded-full px-5 py-3 text-center text-sm font-semibold transition hover:-translate-y-0.5 focus:outline-none focus:ring-3 ${
                index === 0
                  ? "bg-stone-900 text-white hover:bg-stone-700 focus:ring-stone-300"
                  : "border border-violet-200 bg-white text-violet-800 hover:border-violet-300 hover:bg-violet-50 focus:ring-violet-200"
              }`}
            >
              {label}
            </a>
          ))}
        </div>

        <div className="mt-8 grid gap-4 xl:grid-cols-3">
          {ctaVariants.map((variant) => (
            <article
              key={variant.name}
              className="rounded-2xl border border-white/70 bg-white/90 p-4 shadow-sm sm:p-5"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="rounded-full bg-rose-100 px-3 py-1 text-xs font-semibold text-rose-700">
                  {variant.name}
                </span>
              </div>
              <h3 className="mt-3 text-lg font-semibold leading-7 text-stone-950">
                {variant.title}
              </h3>
              <div className="mt-3 space-y-3 text-sm leading-7 text-stone-600">
                {variant.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <div className="mt-5 grid gap-2">
                {variant.buttons.map((label) => (
                  <a
                    key={label}
                    href={CONSULTATION_LINK}
                    className="flex min-h-11 items-center justify-center rounded-full border border-stone-200 bg-stone-50 px-4 py-2 text-center text-sm font-medium text-stone-800 transition hover:border-rose-200 hover:bg-rose-50"
                  >
                    {label}
                  </a>
                ))}
              </div>
              <p className="mt-4 text-xs leading-6 text-stone-500">
                {variant.reminder}
              </p>
            </article>
          ))}
        </div>
      </section>

      <BlockSection title={trustSection.title} subtitle="信任背书" tone="stone">
        <p className="text-sm leading-7 text-stone-600">{trustSection.intro}</p>
        <ul className="mt-4 grid gap-3 md:grid-cols-2">
          {trustSection.items.map((item) => (
            <li
              key={item}
              className="flex gap-3 rounded-2xl border border-stone-200 bg-stone-50 p-4 text-sm leading-7 text-stone-700"
            >
              <span
                className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-stone-500"
                aria-hidden="true"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </BlockSection>

      <div className="rounded-2xl border border-amber-200 bg-amber-50/80 p-4 text-sm leading-7 text-amber-950 sm:p-5">
        {bottomDisclaimer}
      </div>
    </section>
  );
}

function BlockSection({
  title,
  subtitle,
  children,
  tone,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
  tone: "rose" | "amber" | "stone" | "emerald";
}) {
  const toneClass = getToneClass(tone);

  return (
    <section
      className={`rounded-[28px] border bg-white/95 p-5 shadow-sm sm:p-6 ${toneClass.border}`}
    >
      <p className={`text-sm font-medium ${toneClass.kicker}`}>{subtitle}</p>
      <h2 className="mt-2 text-balance text-2xl font-semibold leading-8 text-stone-950">
        {title}
      </h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}

function getToneClass(tone: "rose" | "amber" | "stone" | "emerald") {
  if (tone === "rose") {
    return { border: "border-rose-100", kicker: "text-rose-600" };
  }

  if (tone === "amber") {
    return { border: "border-amber-100", kicker: "text-amber-700" };
  }

  if (tone === "emerald") {
    return { border: "border-emerald-100", kicker: "text-emerald-700" };
  }

  return { border: "border-stone-200", kicker: "text-stone-600" };
}
