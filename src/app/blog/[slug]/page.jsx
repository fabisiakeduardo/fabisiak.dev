import { notFound } from "next/navigation";
import BlogShell from "@/components/BlogShell";
import PostBody from "@/components/PostBody";
import { getPost, getPostSlugs } from "@/lib/posts";

export function generateStaticParams() {
  return getPostSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return {};
  const meta = post.en ?? post;
  return {
    title: meta.title,
    description: meta.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      url: `/blog/${post.slug}`,
      title: meta.title,
      description: meta.excerpt,
    },
  };
}

export default async function PostPage({ params }) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();

  return (
    <BlogShell>
      <PostBody post={post} />
    </BlogShell>
  );
}
