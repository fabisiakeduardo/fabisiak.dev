"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useLang } from "./LangProvider";
import { ArrowUpRight, GitHub } from "./Icons";
import { TechIcon } from "./TechIcon";
import ProjectVisual from "./ProjectVisual";
import SpacetimeContours from "./SpacetimeContours";
import { getProjectLinks } from "@/lib/projects";
import { cx } from "@/lib/cx";

const pad = (n) => String(n).padStart(2, "0");

const actAtmosphere = [
  "bg-[radial-gradient(52%_58%_at_72%_52%,rgb(255_180_84/0.11)_0%,rgb(125_211_252/0.03)_42%,transparent_72%)]",
  "bg-[radial-gradient(52%_58%_at_72%_52%,rgb(125_211_252/0.12)_0%,rgb(99_102_241/0.04)_44%,transparent_72%)]",
  "bg-[radial-gradient(52%_58%_at_72%_52%,rgb(255_180_84/0.09)_0%,rgb(125_211_252/0.07)_42%,transparent_72%)]",
];

// Featured projects as a scroll-driven reel: the stage pins and scrolling
// transitions between acts. On small screens or with reduced motion, the same
// projects render as a clean vertical editorial stack.
export default function ProjectsReel() {
  const { t } = useLang();
  const projects = t.projects.items;
  const wrapRef = useRef(null);
  const barsRef = useRef([]);
  const [reel, setReel] = useState(false);
  const [activeAct, setActiveAct] = useState(0);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 900px)");
    const rm = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReel(mq.matches && !rm.matches);
    sync();
    mq.addEventListener("change", sync);
    rm.addEventListener("change", sync);
    return () => {
      mq.removeEventListener("change", sync);
      rm.removeEventListener("change", sync);
    };
  }, []);

  useEffect(() => {
    window.__beam?.();
  }, [reel]);

  useEffect(() => {
    if (!reel) return undefined;
    const wrap = wrapRef.current;
    if (!wrap) return undefined;
    let raf = 0;
    let index = 0;

    const update = () => {
      raf = 0;
      const rect = wrap.getBoundingClientRect();
      const total = Math.max(1, rect.height - window.innerHeight);
      const progress = Math.min(1, Math.max(0, -rect.top / total));
      const n = projects.length;
      const per = 1 / n;
      const i = Math.min(n - 1, Math.floor(progress / per));
      if (i !== index) {
        index = i;
        setActiveAct(i);
      }
      barsRef.current.forEach((bar, k) => {
        if (!bar) return;
        const fill = k < i ? 1 : k === i ? Math.min(1, Math.max(0, (progress - k * per) / per)) : 0;
        bar.style.transform = `scaleX(${fill})`;
      });
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [reel, projects.length]);

  const jumpToAct = (i) => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    const total = Math.max(1, wrap.offsetHeight - window.innerHeight);
    const wrapTop = wrap.getBoundingClientRect().top + window.scrollY;
    const target = wrapTop + (i / projects.length) * total + 8;
    window.scrollTo({ top: target, behavior: "smooth" });
  };

  const linksFor = (project) =>
    getProjectLinks(project).map((link) => (
      <a
        key={link.url}
        href={link.url}
        target="_blank"
        rel="noreferrer"
        className="group/link inline-flex items-center gap-1 font-mono text-[13px] text-moon transition-colors hover:text-starlight"
      >
        {link.label}
        <ArrowUpRight className="transition-transform duration-150 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
      </a>
    ));

  const head = (
    <div className="mx-auto max-w-[1200px] px-6 md:px-10">
      <div className="reveal-line h-px w-full bg-line" aria-hidden="true" />
      <div className="flex flex-col justify-between gap-4 pt-20 pb-10 md:flex-row md:items-end md:pt-28 md:pb-12">
        <h2 className="title">
          <span className="dia">{t.projects.heading}</span>
        </h2>
        <p className="reveal max-w-[44ch] text-[17px] text-moon" style={{ "--d": "80ms" }}>
          {t.projects.intro}
        </p>
      </div>
    </div>
  );

  // Full-width editorial ledger for open-source projects with tactile hover focus.
  const oss = (
    <div className="relative mx-auto max-w-[1200px] px-6 pb-28 md:px-10">
      <div className="reveal-line h-px w-full bg-line" aria-hidden="true" />
      <div className="flex flex-col justify-between gap-4 pt-20 md:flex-row md:items-end md:pt-28">
        <h3 className="title">
          <span className="dia">{t.projects.oss.heading}</span>
        </h3>
        <p className="reveal max-w-[44ch] text-[16px] leading-[1.55] text-moon" style={{ "--d": "80ms" }}>
          {t.projects.oss.intro}
        </p>
      </div>

      <ul className="dim-list mt-12 border-t border-line">
        {t.projects.oss.items.map((item, i) => (
          <li
            key={item.slug}
            className="reveal group grid gap-3 border-b border-line py-5 md:grid-cols-[235px_minmax(0,1fr)_auto] md:items-baseline md:gap-10"
            style={{ "--d": `${Math.min(i, 6) * 45}ms` }}
          >
            <h4 className="flex items-center gap-2.5 text-[18px] tracking-[-0.015em] text-starlight">
              <TechIcon name={item.stack?.[0] ?? item.name} className="h-4 w-4 opacity-80 transition-opacity group-hover:opacity-100" />
              <Link
                href={`/projects/${item.slug}`}
                className="inline-block transition-[color,transform] duration-200 ease-out group-hover:translate-x-1 group-hover:text-ember"
              >
                {item.name}
              </Link>
            </h4>
            <p className="text-[15px] leading-[1.55] text-moon">{item.description}</p>
            <div className="flex shrink-0 items-center gap-4 font-mono text-[12px]">
              {getProjectLinks(item).map((link) => (
                <a
                  key={link.url}
                  href={link.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-dust transition-colors hover:text-starlight"
                >
                  <GitHub className="h-3.5 w-3.5 opacity-70" />
                  {link.label.replace(/^github\.com\/[^/]+\//, "")}
                  <ArrowUpRight className="transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              ))}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );

  if (!reel) {
    return (
      <section id="projects" className="relative scroll-mt-20 pb-12">
        {head}
        <ul className="mx-auto max-w-[1200px] px-6 pb-16 md:px-10">
          {projects.map((project, i) => (
            <li key={project.slug} className="border-t border-line py-10 first:border-t-0">
              <article className="grid grid-cols-1 items-center gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
                <div className="min-w-0">
                  <p className="tabular font-mono text-[12px] text-dust">
                    {pad(i + 1)} / {pad(projects.length)} · {project.category}
                  </p>
                  <h3 className="mt-2 text-[2.1rem] leading-tight tracking-[-0.03em] md:text-[2.6rem]">
                    <Link href={`/projects/${project.slug}`} className="transition-colors hover:text-ember">
                      {project.name}
                    </Link>
                  </h3>
                  <p className="mt-3 max-w-[54ch] text-[16px] leading-[1.58] text-moon">
                    {project.description}
                  </p>
                  {project.stack.length > 0 && (
                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.stack.slice(0, 6).map((tech) => (
                        <span
                          key={tech}
                          className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white/[0.025] px-2.5 py-1 font-mono text-[11.5px] text-moon"
                        >
                          <TechIcon name={tech} className="h-3.5 w-3.5" />
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                  <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
                    <Link href={`/projects/${project.slug}`} className="btn btn-primary h-10 px-5 text-[14px]">
                      {t.projects.caseStudyCta}
                    </Link>
                    {linksFor(project)}
                  </div>
                </div>
                <ProjectVisual slug={project.slug} className="aspect-[4/3] w-full" />
              </article>
            </li>
          ))}
        </ul>
        {oss}
      </section>
    );
  }

  return (
    <section id="projects" className="relative scroll-mt-20">
      {head}
      <div ref={wrapRef} className="relative" style={{ height: `${projects.length * 100}svh` }}>
        <div className="sticky top-0 h-[100svh] overflow-clip bg-space">
          {/* Thin hairline progress bars across the top. */}
          <div className="absolute inset-x-0 top-[74px] z-20 px-6 md:px-10">
            <div className="mx-auto flex max-w-[1200px] gap-2.5">
              {projects.map((project, i) => (
                <button
                  key={project.slug}
                  type="button"
                  onClick={() => jumpToAct(i)}
                  aria-label={project.name}
                  className="group flex h-7 flex-1 items-center"
                >
                  <i className="block h-[2px] w-full overflow-hidden rounded-full bg-white/15 transition-colors group-hover:bg-white/30">
                    <span
                      ref={(el) => (barsRef.current[i] = el)}
                      className="block h-full w-full origin-left bg-white"
                    />
                  </i>
                </button>
              ))}
            </div>
          </div>

          {projects.map((project, i) => (
            <article
              key={project.slug}
              data-on={i === activeAct ? "true" : "false"}
              inert={i !== activeAct}
              aria-label={project.name}
              className="reel-act flex items-center px-6 pt-20 pb-20 md:px-10"
            >
              {/* Per-act ambient depth pool + subtle spacetime contours */}
              <div
                className={cx("pointer-events-none absolute inset-0", actAtmosphere[i] ?? actAtmosphere[0])}
                aria-hidden="true"
              />
              <SpacetimeContours
                variant={i % 2 === 0 ? "top-right" : "bottom-left"}
                tone={i === 1 ? "ion" : "ember"}
                className="absolute inset-x-0 top-12 h-[500px] w-full opacity-75"
              />

              <div className="relative mx-auto grid w-full max-w-[1200px] items-center gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-12">
                <div className="min-w-0 text-left">
                  <p className="reel-stagger flex items-baseline gap-3 font-mono text-[12.5px] text-dust" style={{ "--rd": "0ms" }}>
                    <span className="font-pixel text-[20px] leading-none text-starlight">{pad(i + 1)}</span>
                    <span>/ {pad(projects.length)} · {project.category}</span>
                  </p>
                  <h3
                    className="reel-stagger mt-3 text-[clamp(2.75rem,5vw,4.5rem)] leading-[1.0] tracking-[-0.04em] text-starlight"
                    style={{ "--rd": "55ms" }}
                  >
                    {project.name}
                  </h3>
                  <p className="reel-stagger mt-5 max-w-[46ch] text-[17px] leading-[1.6] text-moon" style={{ "--rd": "110ms" }}>
                    {project.description}
                  </p>

                  {project.stack.length > 0 && (
                    <div className="reel-stagger mt-6 flex flex-wrap gap-2" style={{ "--rd": "155ms" }}>
                      {project.stack.slice(0, 6).map((tech) => (
                        <span
                          key={tech}
                          className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white/[0.025] px-2.5 py-1 font-mono text-[11.5px] text-moon"
                        >
                          <TechIcon name={tech} className="h-3.5 w-3.5" />
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="reel-stagger mt-8 flex flex-wrap items-center gap-x-6 gap-y-3" style={{ "--rd": "200ms" }}>
                    <Link href={`/projects/${project.slug}`} className="btn btn-primary">
                      {t.projects.caseStudyCta}
                    </Link>
                    {linksFor(project)}
                  </div>
                </div>

                {/* Floating 3D point-cloud sculpture directly on pure black. */}
                <div className="flex h-[58svh] w-full items-center justify-center">
                  <ProjectVisual slug={project.slug} className="h-full w-full" />
                </div>
              </div>
            </article>
          ))}

          {/* Quiet act switcher at the bottom of the stage. */}
          <div className="pointer-events-none absolute inset-x-0 bottom-7 z-20 flex justify-center px-6">
            <div className="pointer-events-auto inline-flex items-center gap-1 rounded-full border border-line bg-space p-1 font-mono text-[12px]">
              {projects.map((project, i) => (
                <button
                  key={project.slug}
                  type="button"
                  onClick={() => jumpToAct(i)}
                  className={cx(
                    "rounded-full px-3.5 py-1.5 transition-colors",
                    activeAct === i ? "bg-starlight text-space" : "text-moon hover:text-starlight",
                  )}
                >
                  {project.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
      {oss}
    </section>
  );
}
