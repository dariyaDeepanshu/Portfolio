import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { MDXRemote } from "next-mdx-remote/rsc";
import { Reveal } from "@/components/reveal";
import { getAllPosts, getPostSource } from "@/lib/blog";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostSource(slug);
  if (!post) return {};
  return {
    title: post.meta.title,
    description: post.meta.summary,
    openGraph: { title: post.meta.title, description: post.meta.summary },
  };
}

export default async function WritingPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPostSource(slug);
  if (!post) notFound();

  return (
    <article className="mx-auto max-w-2xl px-4 pb-24 pt-32">
      <Link
        href="/writing"
        className="inline-flex items-center gap-2 font-mono text-xs text-muted transition-colors hover:text-accent"
      >
        <ArrowLeft size={14} /> all writing
      </Link>

      <header className="mt-8">
        <p className="font-mono text-xs text-accent">{post.meta.date}</p>
        <h1 className="font-display mt-3 text-3xl font-semibold tracking-tight sm:text-5xl">
          {post.meta.title}
        </h1>
        {post.meta.summary && (
          <p className="mt-4 text-lg leading-relaxed text-muted">{post.meta.summary}</p>
        )}
      </header>

      <Reveal className="prose prose-neutral dark:prose-invert mt-14 max-w-none">
        <MDXRemote source={post.content} />
      </Reveal>
    </article>
  );
}
