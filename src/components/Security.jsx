"use client";

import Link from "next/link";
import { useLang } from "./LangProvider";
import { ArrowUpRight, CreditCardIcon, DatabaseIcon, KeyIcon, LockIcon, ShieldIcon } from "./Icons";
import SpacetimeContours from "./SpacetimeContours";

const shippedIcons = [KeyIcon, DatabaseIcon, CreditCardIcon, ShieldIcon];

function splitHeading(text) {
  const words = text.split(" ");
  const cut = Math.max(1, Math.ceil(words.length / 2));
  return [words.slice(0, cut).join(" "), words.slice(cut).join(" ")];
}

// Editorial security section with two-tone display heading and subtle spacetime contours.
export default function Security() {
  const { t } = useLang();
  const s = t.security;
  const [headLead, headAccent] = splitHeading(s.heading);

  return (
    <section id="security" className="relative scroll-mt-20 overflow-hidden py-16 md:py-24">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_55%_at_18%_45%,rgb(125_211_252/0.07)_0%,transparent_72%)]"
        aria-hidden="true"
      />
      <SpacetimeContours
        variant="bottom-left"
        tone="ion"
        className="absolute inset-x-0 bottom-0 h-[440px] w-full opacity-75"
      />
      <div className="relative mx-auto max-w-[1200px] px-6 md:px-10">
        <div className="reveal-line h-px w-full bg-line" aria-hidden="true" />

        <div className="grid gap-12 pt-14 md:pt-16 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <h2 className="title">
              <span className="dia">
                {headLead}
                {headAccent && <span className="text-ion"> {headAccent}</span>}
              </span>
            </h2>
            {s.intro && (
              <p className="reveal mt-5 max-w-[42ch] text-lg leading-[1.55] text-moon" style={{ "--d": "70ms" }}>
                {s.intro}
              </p>
            )}

            <div className="reveal mt-10 border-t border-line pt-6" style={{ "--d": "120ms" }}>
              <h3 className="flex items-center gap-2 font-mono text-[12px] text-dust">
                <LockIcon className="h-3.5 w-3.5 text-ion" />
                <span>{s.learningLabel}</span>
              </h3>
              <ul className="mt-3 space-y-2">
                {s.learning.map((item) => (
                  <li key={item} className="text-[17px] leading-[1.5] text-starlight">
                    {item}
                  </li>
                ))}
              </ul>
              {s.note && <p className="mt-3 text-[15px] text-dust">{s.note}</p>}

              <svg
                viewBox="0 0 260 96"
                fill="none"
                className="mt-8 w-full max-w-[260px] text-white/30"
                aria-hidden="true"
              >
                <path d="M10 88 A 120 120 0 0 1 250 88" stroke="currentColor" strokeWidth="1" strokeDasharray="3 6" />
                <path d="M44 88 A 86 86 0 0 1 216 88" stroke="currentColor" strokeOpacity="0.65" strokeWidth="1" />
                <path d="M78 88 A 52 52 0 0 1 182 88" stroke="#7dd3fc" strokeOpacity="0.45" strokeWidth="1" />
                <line x1="0" y1="88" x2="260" y2="88" stroke="currentColor" strokeOpacity="0.25" />
                <circle cx="130" cy="88" r="3" fill="#ffb454" />
                <circle cx="192" cy="28" r="2.5" fill="#7dd3fc" />
                <circle cx="192" cy="28" r="9" stroke="#7dd3fc" strokeOpacity="0.45" className="vis-ripple" />
              </svg>
            </div>
          </div>

          <div className="lg:col-span-7">
            <h3 className="reveal flex items-center gap-2 font-mono text-[12px] text-dust">
              <ShieldIcon className="h-3.5 w-3.5 text-ember" />
              <span>{s.shippedLabel}</span>
            </h3>
            <ul className="dim-list mt-4 border-t border-line">
              {s.shipped.map((item, i) => {
                const Icon = shippedIcons[i] ?? ShieldIcon;
                return (
                  <li key={item.key} className="reveal border-b border-line" style={{ "--d": `${i * 75}ms` }}>
                    <Link
                      href={item.href}
                      className="group flex items-start gap-4 py-5"
                    >
                      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-line bg-white/[0.025] text-moon transition-colors group-hover:border-line-strong group-hover:text-ember">
                        <Icon className="h-4 w-4" />
                      </span>
                      <span className="min-w-0 flex-1 text-[16px] leading-[1.55] text-moon transition-[color,transform] duration-200 ease-out group-hover:translate-x-1 group-hover:text-starlight">
                        {item.text}
                      </span>
                      <ArrowUpRight className="mt-1 shrink-0 text-dust transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-starlight" />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
