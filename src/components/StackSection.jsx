"use client";

import { useLang } from "./LangProvider";
import Terminal from "./Terminal";
import { TechIcon } from "./TechIcon";

// Interactive Arch Linux / Ghostty terminal paired with a visual iconized stack matrix.
export default function StackSection() {
  const { t } = useLang();

  return (
    <section id="stack" className="relative scroll-mt-20 py-20 md:py-28">
      <div className="mx-auto max-w-[1200px] px-6 md:px-10">
        <div className="reveal-line h-px w-full bg-line" aria-hidden="true" />

        <div className="mx-auto max-w-[920px] pt-16 text-center md:pt-20">
          <h2 className="title">
            <span className="dia">{t.stack.heading}</span>
          </h2>
          <p className="reveal mx-auto mt-4 max-w-[44ch] text-[17px] leading-[1.55] text-moon" style={{ "--d": "70ms" }}>
            {t.stack.intro}
          </p>

          <div className="reveal relative mt-10 text-left" style={{ "--d": "120ms" }}>
            <svg
              viewBox="0 0 960 380"
              fill="none"
              className="pointer-events-none absolute -inset-x-10 -top-10 -z-10 hidden w-[calc(100%+5rem)] text-white/[0.07] md:block"
              aria-hidden="true"
            >
              <ellipse cx="480" cy="190" rx="455" ry="155" stroke="currentColor" strokeWidth="1" strokeDasharray="3 8" />
              <ellipse cx="480" cy="190" rx="410" ry="132" stroke="currentColor" strokeWidth="1" />
              <circle cx="924" cy="190" r="2.5" fill="#ffb454" fillOpacity="0.8" />
              <circle cx="70" cy="190" r="2" fill="#7dd3fc" fillOpacity="0.8" />
            </svg>
            <Terminal />
          </div>
        </div>

        {/* Visual iconized stack index across all 5 categories */}
        <div className="mt-14 grid gap-x-10 gap-y-8 border-t border-line pt-12 sm:grid-cols-2 lg:grid-cols-3">
          {t.stack.groups.map((group, idx) => (
            <div key={group.name} className="reveal min-w-0" style={{ "--d": `${idx * 55}ms` }}>
              <h3 className="font-mono text-[12px] uppercase tracking-[0.08em] text-dust">{group.name}</h3>
              <ul className="mt-3.5 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="inline-flex items-center gap-2 rounded-full border border-line bg-[#08080b] px-3 py-1.5 font-mono text-[12px] text-starlight/88 transition-[border-color,color] duration-150 hover:border-white/30 hover:text-starlight"
                  >
                    <TechIcon name={item} className="h-4 w-4" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
