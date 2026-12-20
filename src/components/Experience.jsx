"use client";

import { useLang } from "./LangProvider";
import { ArrowUpRight, BriefcaseIcon } from "./Icons";
import { TechIcon } from "./TechIcon";

// Sticky left overview paired with scrolling contract entries and iconized tech badges.
export default function Experience() {
  const { t } = useLang();

  return (
    <section id="experience" className="relative scroll-mt-20 py-16 md:py-24">
      <div className="mx-auto max-w-[1200px] px-6 md:px-10">
        <div className="reveal-line h-px w-full bg-line" aria-hidden="true" />

        <div className="grid gap-12 pt-14 md:pt-16 lg:grid-cols-12 lg:gap-14">
          <div className="lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
            <h2 className="title">
              <span className="dia">{t.experience.heading}</span>
            </h2>
            <div className="reveal" style={{ "--d": "80ms" }}>
              <p className="mt-6 flex items-start gap-2.5 text-[18px] leading-snug tracking-[-0.015em] text-starlight">
                <BriefcaseIcon className="mt-1 h-4 w-4 shrink-0 text-ember" />
                <span>{t.experience.intro.role}</span>
              </p>
              <p className="tabular mt-2 font-mono text-[12px] text-dust">{t.experience.intro.period}</p>
              <p className="mt-4 max-w-[36ch] text-[15px] leading-[1.6] text-moon">{t.experience.intro.text}</p>
            </div>
          </div>

          <ol className="border-t border-line lg:col-span-8">
            {t.experience.items.map((job, i) => (
              <li
                key={job.company}
                className="reveal border-b border-line py-9 first:pt-8"
                style={{ "--d": `${Math.min(i, 3) * 60}ms` }}
              >
                <div className="flex flex-col justify-between gap-1.5 sm:flex-row sm:items-baseline">
                  <h3 className="text-2xl tracking-[-0.025em] text-starlight md:text-[1.75rem]">{job.company}</h3>
                  <p className="tabular font-mono text-[12px] text-dust">{job.period}</p>
                </div>

                <ul className="mt-4 space-y-2.5 text-[15.5px] leading-[1.6] text-moon">
                  {job.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap gap-1.5">
                    {job.tags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white/[0.02] px-2.5 py-1 font-mono text-[11.5px] text-moon"
                      >
                        <TechIcon name={tag} className="h-3.5 w-3.5" />
                        {tag}
                      </span>
                    ))}
                  </div>
                  {job.links.length > 0 && (
                    <div className="flex flex-wrap items-center gap-4 font-mono text-[12px]">
                      {job.links.map((link) => (
                        <a
                          key={link.label}
                          href={link.url}
                          target="_blank"
                          rel="noreferrer"
                          className="group/link inline-flex items-center gap-1 text-ion underline decoration-ion/35 underline-offset-4 transition-colors hover:text-starlight hover:decoration-starlight/70"
                        >
                          {link.label}
                          <ArrowUpRight className="transition-transform duration-150 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
