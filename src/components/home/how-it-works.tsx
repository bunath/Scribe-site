import { Reveal } from "@/components/ui/reveal";
import type { Dictionary } from "@/i18n/dictionaries/fr";

export function HowItWorks({ t }: { t: Dictionary["howItWorks"] }) {
  return (
    <section className="mx-auto max-w-7xl px-5 pb-16 sm:px-8 sm:pb-20">
      <Reveal>
        <div className="mb-8">
          <p className="mb-1 text-xs font-bold uppercase tracking-widest text-scribe-blue">{t.kicker}</p>
          <h2 className="text-3xl font-extrabold tracking-tight text-scribe-ink sm:text-4xl">
            {t.title}
          </h2>
        </div>
      </Reveal>
      <ol className="grid gap-4 md:grid-cols-3">
        {t.steps.map((step, index) => (
          <Reveal key={step.title} delay={index * 0.12} className="h-full">
            <li className="feature-card flex h-full gap-4">
              <span className="step-number">{index + 1}</span>
              <div className="min-w-0">
                <h3 className="text-base font-bold text-scribe-ink">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-scribe-muted">{step.text}</p>
              </div>
            </li>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}
