"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { useLang } from "./LangProvider";
import CopyEmail from "./CopyEmail";
import { ArrowUpRight, Globe, Rotate, TerminalIcon } from "./Icons";
import { cx } from "@/lib/cx";
import { ship } from "@/lib/ship";

// Three.js is only needed on the client, so it ships as its own lazy chunk.
const PlanetScene = dynamic(() => import("./PlanetScene"), { ssr: false });

const pad = (n) => String(n).padStart(2, "0");

const stripItems = [
  ["about", "/#about"],
  ["projects", "/#projects"],
  ["security", "/#security"],
  ["experience", "/#experience"],
  ["stack", "/#stack"],
];

export default function Hero() {
  const { t } = useLang();
  const words = t.hero.name.split(" ");

  const [entered, setEntered] = useState(false);
  useEffect(() => {
    const id = requestAnimationFrame(() => setEntered(true));
    return () => cancelAnimationFrame(id);
  }, []);

  const enter = (kind) => cx(kind, entered && "is-in");

  const roleLabel = t.hero.facts[0]?.value ?? "";
  const locationLabel = t.hero.facts[1]?.value ?? "";
  const expLabel = t.hero.facts[3]?.value ?? "";
  const focusWords = t.about.facts[3]?.value?.split(",").map((s) => s.trim()) ?? [];

  return (
    <section id="top" className="relative flex min-h-[100svh] flex-col overflow-hidden bg-space">
      <div className="absolute inset-0" aria-hidden="true">
        <PlanetScene />
      </div>

      <div className="pointer-events-none relative z-20 mx-auto flex min-h-[100svh] w-full max-w-[1280px] flex-col justify-between px-6 pt-20 pb-0 md:px-10">
        {/* Main Mojinho-inspired spatial hero: bold left typography, center-right 3D Earth, quiet editorial callouts on the right. */}
        <div className="grid flex-1 items-center gap-8 pt-[330px] pb-10 md:pt-12 lg:grid-cols-12 lg:gap-6 lg:pt-8">
          <div className="pointer-events-auto text-left lg:col-span-5">
            <p
              className={enter("rise font-mono text-[11.5px] uppercase tracking-[0.14em] text-dust")}
              style={{ "--d": "20ms" }}
            >
              {roleLabel}
            </p>

            <h1
              className={enter(
                "rise mt-4 flex flex-wrap gap-x-[0.32em] font-pixel text-[clamp(2.85rem,5.5vw,5.4rem)] leading-[0.98] text-starlight",
              )}
              style={{ "--d": "80ms" }}
              aria-label={t.hero.name}
            >
              {words.map((word, i) => (
                <span key={`${word}-${i}`} className="dia" style={{ "--l": i }} aria-hidden="true">
                  {word}
                </span>
              ))}
            </h1>

            <p
              className={enter(
                "rise mt-6 max-w-[42ch] text-[clamp(1rem,1.2vw,1.125rem)] leading-[1.6] text-moon",
              )}
              style={{ "--d": "160ms" }}
            >
              {t.hero.role}
            </p>

            <div
              className={enter("rise-soft mt-8 flex flex-wrap items-center gap-3")}
              style={{ "--d": "240ms" }}
            >
              <a href="#projects" className="btn btn-primary group">
                {t.hero.ctaPrimary}
                <ArrowUpRight className="transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <CopyEmail />
              <button
                type="button"
                onClick={() => ship.emit("shell:open")}
                className="btn btn-ghost gap-2 px-4 font-mono text-[13px]"
              >
                <TerminalIcon className="h-3.5 w-3.5 text-ember" />
                <span>shell</span>
                <kbd className="rounded border border-line px-1.5 py-0.5 text-[10px] leading-none text-dust">/</kbd>
              </button>
            </div>
          </div>

          {/* Open center-right zone so Earth breathes and can be spun/clicked freely. */}
          <div className="hidden lg:col-span-4 lg:block" aria-hidden="true" />

          {/* Right editorial spatial column (Mojinho-inspired floating callouts). */}
          <div
            className={enter(
              "rise hidden h-full flex-col justify-between py-12 text-right lg:col-span-3 lg:flex",
            )}
            style={{ "--d": "300ms" }}
          >
            {/* Upper-right stacked keywords from real Focus data */}
            <div className="ml-auto flex flex-col items-end">
              <ul className="space-y-1 font-mono text-[11px] uppercase tracking-[0.12em] text-moon/80">
                {focusWords.map((word) => (
                  <li key={word}>{word}</li>
                ))}
              </ul>
              <span className="mt-3 block h-px w-6 bg-white/30" aria-hidden="true" />
            </div>

            {/* Middle-right subtle location + experience marker */}
            <div className="ml-auto flex flex-col items-end text-right">
              <Globe className="h-5 w-5 text-starlight/80" />
              <p className="mt-2.5 font-mono text-[11px] uppercase tracking-[0.1em] text-moon">
                {locationLabel}
              </p>
              <p className="mt-0.5 font-mono text-[11px] text-dust">{expLabel}</p>
              <span className="mt-3 block h-px w-6 bg-white/30" aria-hidden="true" />
            </div>

            {/* Bottom-right drag cue + minimal animated scroll mouse pill */}
            <div className="ml-auto flex flex-col items-end gap-4">
              <p className="inline-flex items-center gap-2 font-mono text-[11.5px] text-dust">
                <Rotate className="h-3.5 w-3.5" />
                {t.hero.dragHint}
              </p>
              <a
                href="#about"
                aria-label={t.nav.about}
                className="pointer-events-auto flex flex-col items-center gap-2 text-dust transition-colors hover:text-starlight"
              >
                <span className="flex h-8 w-5 items-start justify-center rounded-full border border-white/25 p-1">
                  <span className="scroll-dot h-1.5 w-1 rounded-full bg-white/80" />
                </span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom 5-column Mojinho-style architectural section index bar */}
        <nav
          aria-label={t.nav.label}
          className={enter(
            "rise pointer-events-auto grid grid-cols-2 border-t border-line sm:grid-cols-3 lg:grid-cols-5",
          )}
          style={{ "--d": "360ms" }}
        >
          {stripItems.map(([key, href], i) => (
            <a
              key={key}
              href={href}
              className="group flex flex-col justify-between gap-3 border-r border-line px-4 py-4 transition-colors last:border-r-0 hover:bg-white/[0.03] first:pl-0"
            >
              <span className="tabular font-mono text-[11px] text-dust">{pad(i + 1)}</span>
              <span className="flex items-center justify-between gap-2 text-[15px] tracking-[-0.015em] text-starlight/90 transition-colors group-hover:text-starlight">
                <span>{t.nav[key]}</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-dust transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-starlight" />
              </span>
            </a>
          ))}
        </nav>
      </div>
    </section>
  );
}
