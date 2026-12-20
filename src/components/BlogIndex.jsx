"use client";

import { useLang } from "./LangProvider";
import PostRow from "./PostRow";

export default function BlogIndex({ posts }) {
  const { t } = useLang();

  return (
    <div className="mx-auto max-w-[1200px] px-6 pb-24 pt-28 md:px-10 md:pt-36">
      <h1 className="title">
        <span className="dia">{t.blog.heading}</span>
      </h1>
      <p className="mt-4 max-w-[46ch] text-lg text-moon">{t.blog.intro}</p>
      <div className="mt-10">
        {posts.map((post) => (
          <PostRow key={post.slug} post={post} as="h2" showTags />
        ))}
      </div>
    </div>
  );
}
