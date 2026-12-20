"use client";

import { useLang } from "./LangProvider";
import CopyEmail from "./CopyEmail";
import { ArrowUpRight, GitHub, LinkedIn } from "./Icons";
import SpacetimeContours from "./SpacetimeContours";

export default function Footer() {
  const { t } = useLang();
  const words = t.footer.heading.split(" ");
  const lastWord = words.pop();
  const headLead = words.join(" ");

  return (
    <footer id="contact" className="relative scroll-mt-20 overflow-hidden pb-10 pt-20 md:pt-28">
      {/* Subtle breathing golden horizon arc + flowing contours */}
      <div
        className="horizon-arc pointer-events-none absolute inset-x-0 bottom-0 h-[56vh] bg-[radial-gradient(65%_72%_at_50%_104%,rgb(255_180_84/0.15)_0%,rgb(255_120_40/0.05)_36%,transparent_72%)]"
        aria-hidden="true"
      />
      <SpacetimeContours
        variant="top-right"
        tone="ember"
        className="absolute inset-x-0 top-0 h-[420px] w-full opacity-70"
      />
      <svg
        viewBox="0 0 1440 260"
        fill="none"
        className="horizon-arc pointer-events-none absolute inset-x-0 bottom-0 w-full"
        aria-hidden="true"
      >
        <path
          d="M-120 260 Q720 40 1560 260"
          stroke="url(#footer-arc)"
          strokeWidth="1"
        />
        <defs>
          <linearGradient id="footer-arc" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="white" stopOpacity="0" />
            <stop offset="50%" stopColor="#ffb454" stopOpacity="0.48" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>

      <div className="relative mx-auto max-w-[1200px] px-6 md:px-10">
        <div className="reveal-line mb-20 h-px w-full bg-line" aria-hidden="true" />

        <h2 className="max-w-[20ch] text-[clamp(2.75rem,6.8vw,5.75rem)] leading-[0.98] tracking-[-0.04em] text-starlight">
          <span className="dia">
            {headLead} <span className="text-ember">{lastWord}</span>
          </span>
        </h2>
        <p className="reveal mt-6 max-w-[50ch] text-lg leading-[1.58] text-moon" style={{ "--d": "80ms" }}>
          {t.footer.note}
        </p>

        <div className="reveal mt-10 flex flex-wrap items-center gap-3" style={{ "--d": "150ms" }}>
          <CopyEmail variant="primary" />
          {t.footer.socials.map((social) => {
            const Icon = social.label.toLowerCase().includes("github") ? GitHub : LinkedIn;
            return (
              <a key={social.label} href={social.url} target="_blank" rel="noreferrer" className="btn btn-ghost group">
                <Icon className="h-4 w-4 text-moon transition-colors group-hover:text-starlight" />
                {social.label}
                <ArrowUpRight className="transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            );
          })}
        </div>

        <div className="mt-24 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-6 font-mono text-[12.5px] text-dust">
          <p>{t.footer.copyright}</p>
          <p>{t.footer.location}</p>
        </div>
      </div>
    </footer>
  );
}
