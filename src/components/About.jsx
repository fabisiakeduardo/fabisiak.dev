"use client";

import { useLang } from "./LangProvider";
import { Cpu, Globe, GraduationCap, MapPin } from "./Icons";
import SpacetimeContours from "./SpacetimeContours";

const factIcons = [MapPin, GraduationCap, Globe, Cpu];

// Wide editorial manifesto statement with crisp iconized facts strip.
export default function About() {
  const { t } = useLang();

  return (
    <section id="about" className="relative scroll-mt-20 overflow-hidden py-16 md:py-24">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_60%_at_78%_30%,rgb(125_211_252/0.06)_0%,transparent_72%)]"
        aria-hidden="true"
      />
      <SpacetimeContours
        variant="top-right"
        tone="ion"
        className="absolute inset-x-0 top-0 h-[420px] w-full opacity-80"
      />
      <div className="relative mx-auto max-w-[1200px] px-6 md:px-10">
        <div className="pt-8 md:pt-12">
          <div className="flex items-center justify-between">
            <h2 className="font-mono text-[12.5px] text-dust">
              <span className="dia">{t.about.heading}</span>
            </h2>
            <span className="font-mono text-[11px] text-white/25" aria-hidden="true">
              +
            </span>
          </div>

          <p className="reveal mt-8 max-w-[38ch] text-[clamp(1.45rem,2.6vw,2.35rem)] leading-[1.32] tracking-[-0.028em] text-starlight/95">
            {t.about.body}
          </p>

          <div className="reveal-line mt-16 h-px w-full bg-line" aria-hidden="true" />
          <dl className="grid gap-x-10 gap-y-6 pt-8 sm:grid-cols-2 lg:grid-cols-4">
            {t.about.facts.map((fact, i) => {
              const Icon = factIcons[i] ?? Globe;
              return (
                <div key={fact.label} className="reveal min-w-0" style={{ "--d": `${i * 70}ms` }}>
                  <dt className="flex items-center gap-2 font-mono text-[12px] text-dust">
                    <Icon className="h-3.5 w-3.5 text-moon/80" />
                    <span>{fact.label}</span>
                  </dt>
                  <dd className="mt-2 text-[15px] leading-[1.5] text-moon">{fact.value}</dd>
                </div>
              );
            })}
          </dl>
        </div>
      </div>
    </section>
  );
}
