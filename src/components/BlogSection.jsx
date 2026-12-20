"use client";

import { useLang } from "./LangProvider";
import PostRow from "./PostRow";

export default function BlogSection({ posts }) {
  const { t } = useLang();

  if (!posts?.length) return null;

  return (
    <section id="blog" className="relative scroll-mt-20 py-16 md:py-24">
      <div className="mx-auto max-w-[1200px] px-6 md:px-10">
        <div className="reveal-line h-px w-full bg-line" aria-hidden="true" />
        <div className="pt-14 md:pt-16">
          <h2 className="title">
            <span className="dia">{t.blog.heading}</span>
          </h2>
          <div className="dim-list mt-10 border-t border-line">
            {posts.map((post, i) => (
              <div key={post.slug} className="reveal" style={{ "--d": `${i * 80}ms` }}>
                <PostRow post={post} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
