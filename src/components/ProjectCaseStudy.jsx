"use client";

import Link from "next/link";
import { getProject, getProjectLinks } from "@/lib/projects";
import { useLang } from "./LangProvider";
import { ArrowLeft, ArrowUpRight } from "./Icons";
import { TechIcon } from "./TechIcon";

const sections = ["problem", "approach", "decisions", "outcome"];
const pad = (n) => String(n).padStart(2, "0");

export default function ProjectCaseStudy({ slug }) {
  const { lang, t } = useLang();
  const project = getProject(slug, lang);

  if (!project) return null;

  const labels = t.projects.caseStudyLabels;
  const category = project.category.split(" · ").join(", ").toLowerCase();
  const links = getProjectLinks(project);

  return (
    <article className="mx-auto max-w-[1100px] px-6 pb-24 pt-28 md:px-10 md:pt-36">
      <Link
        href="/#projects"
        className="inline-flex items-center gap-2 font-mono text-[13.5px] text-dust hover:text-starlight"
      >
        <ArrowLeft />
        {t.projects.backToProjects}
      </Link>

      <header className="mt-10 md:mt-14">
        <h1 className="text-[clamp(2.75rem,7vw,5.5rem)] leading-[0.98] tracking-[-0.035em]">
          <span className="dia">{project.name}</span>
        </h1>
        <p className="mt-6 max-w-[58ch] text-lg leading-[1.55] text-moon md:text-xl">{project.description}</p>

        <div className="mt-8 flex flex-wrap items-center gap-2.5">
          {links.map((link) => (
            <a
              key={link.url}
              href={link.url}
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary h-auto min-h-11 max-w-full whitespace-normal py-2 text-left wrap-anywhere"
            >
              {link.label}
              <ArrowUpRight className="shrink-0" />
            </a>
          ))}
          {project.stack.map((item) => (
            <span
              key={item}
              className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white/[0.025] px-3 py-1.5 font-mono text-[12px] text-moon"
            >
              <TechIcon name={item} className="h-3.5 w-3.5" />
              {item}
            </span>
          ))}
        </div>
      </header>

      <div className="mt-14 grid gap-10 lg:grid-cols-12">
        <nav className="lg:sticky lg:top-24 lg:col-span-3 lg:self-start" aria-label={t.projects.contentsLabel}>
          <ol className="space-y-1.5 font-mono text-[13.5px]">
            {sections.map((key) => (
              <li key={key}>
                <a href={`#${key}`} className="text-moon hover:text-starlight">
                  {labels[key]}
                </a>
              </li>
            ))}
          </ol>
          <p className="mt-6 font-mono text-[12.5px] text-dust">{category}</p>
        </nav>

        <div className="space-y-14 lg:col-span-9">
          {sections.map((key) => (
            <section key={key} id={key} className="scroll-mt-24">
              <h2 className="text-2xl font-semibold tracking-[-0.02em]">{labels[key]}</h2>
              {key === "decisions" ? (
                <ol className="mt-6 grid gap-4 sm:grid-cols-2">
                  {project.decisions.map((decision, index) => (
                    <li key={decision.title ?? decision.description} className="border-t border-line pt-5">
                      <p className="tabular font-mono text-[12px] text-dust" aria-hidden="true">
                        {pad(index + 1)}
                      </p>
                      {decision.title && (
                        <h3 className="mt-2 text-lg font-medium leading-snug text-starlight">{decision.title}</h3>
                      )}
                      <p className="mt-2 text-[15px] leading-[1.6] text-moon">{decision.description}</p>
                    </li>
                  ))}
                </ol>
              ) : (
                <p className="mt-4 max-w-[62ch] text-lg leading-[1.6] text-moon">{project[key]}</p>
              )}
            </section>
          ))}
        </div>
      </div>
    </article>
  );
}
