"use client";

import Link from "next/link";
import { useLang } from "./LangProvider";
import { ArrowUpRight, ClockIcon } from "./Icons";

export default function PostRow({ post, as: Tag = "h3", showTags = false }) {
  const { t, lang } = useLang();
  const meta = (lang === "en" && post.en) || post;
  const ptOnly = lang === "en" && !post.en;

  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group grid gap-4 border-b border-line py-7 transition-colors md:grid-cols-[190px_minmax(0,1fr)_auto] md:items-start md:gap-10"
    >
      <p className="tabular font-mono text-[12.5px] leading-[1.6] text-dust">
        <span className="block text-moon">{meta.date}</span>
        <span className="mt-1 inline-flex items-center gap-1.5">
          <ClockIcon className="h-3.5 w-3.5 text-dust/80" />
          {ptOnly ? `(${t.blog.ptOnly}) ` : ""}
          {meta.readingTime}
        </span>
      </p>

      <div className="min-w-0">
        <Tag className="text-2xl leading-tight tracking-[-0.025em] text-starlight transition-[color,transform] duration-200 ease-out group-hover:translate-x-1 group-hover:text-ember md:text-[1.85rem]">
          {meta.title}
        </Tag>
        <p className="mt-2.5 max-w-[60ch] text-[15.5px] leading-[1.58] text-moon">{meta.excerpt}</p>
        {showTags && meta.tags?.length > 0 && (
          <p className="mt-3 font-mono text-[12.5px] text-dust">{meta.tags.join(", ")}</p>
        )}
        <span className="link mt-4 inline-flex items-center gap-1 font-mono text-[13px] text-starlight/85">
          {t.blog.readMore}
          <ArrowUpRight className="transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>

      <ArrowUpRight className="hidden h-5 w-5 shrink-0 text-dust transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-starlight md:block" />
    </Link>
  );
}
