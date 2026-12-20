"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useLang } from "./LangProvider";

export default function PostBody({ post }) {
  const { t, lang } = useLang();
  const meta = (lang === "en" && post.en) || post;
  const ptOnly = lang === "en" && !post.en;

  useEffect(() => {
    const expected = `${meta.title} · fabisiak.dev`;
    const sync = () => {
      if (document.title !== expected) document.title = expected;
    };
    sync();
    const observer = new MutationObserver(sync);
    observer.observe(document.head, { childList: true, subtree: true, characterData: true });
    return () => observer.disconnect();
  }, [meta.title]);

  return (
    <div className="px-6 pb-24 pt-28 md:px-10 md:pt-36">
      <article className="mx-auto max-w-[68ch]">
        <Link href="/blog" className="font-mono text-[13.5px] text-dust hover:text-starlight">
          {t.blog.backToBlog}
        </Link>

        <p className="tabular mt-10 font-mono text-[13px] text-dust">
          <time dateTime={meta.date}>{meta.date}</time> ({meta.readingTime}
          {ptOnly ? `, ${t.blog.ptOnly}` : ""})
        </p>
        <h1 className="mt-3 text-[clamp(2.25rem,5.5vw,3.75rem)] font-semibold leading-[1.05] tracking-[-0.03em]">
          {meta.title}
        </h1>
        {meta.tags?.length > 0 && (
          <p className="mt-5 font-mono text-[13px] text-dust">{meta.tags.join(", ")}</p>
        )}

        <div className="post-content mt-10" dangerouslySetInnerHTML={{ __html: meta.html }} />
      </article>
    </div>
  );
}
