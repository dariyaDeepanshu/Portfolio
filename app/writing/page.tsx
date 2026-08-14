import type { Metadata } from "next";
import Link from "next/link";
import { PenLine, ArrowUpRight } from "lucide-react";
import { Section } from "@/components/section";
import { Reveal } from "@/components/reveal";
import { EmptyState } from "@/components/empty-state";
import { TiltCard } from "@/components/tilt-card";
import { getAllPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Writing",
  description: "Technical write-ups and case-study deep dives.",
};

export default function WritingPage() {
  const posts = getAllPosts();

  return (
    <div className="pt-16">
      <Section eyebrow="writing" title="Notes from the work.">
        {posts.length === 0 ? (
          <Reveal>
            <EmptyState
              icon={PenLine}
              title="First post coming soon"
              description="Longer technical write-ups will be published here — deeper than a project case study. In the meantime, the projects page covers real results in detail."
            />
          </Reveal>
        ) : (
          <div className="grid gap-6 md:grid-cols-2">
            {posts.map((post, i) => (
              <Reveal key={post.slug} delay={i * 70}>
                <TiltCard className="h-full">
                  <Link
                    href={`/writing/${post.slug}`}
                    data-cursor="link"
                    className="group glass relative block h-full rounded-2xl p-6 transition-shadow duration-300 hover:shadow-[0_20px_60px_-20px_rgb(var(--accent)/0.35)] sm:p-8"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <p className="font-mono text-xs text-muted">{post.date}</p>
                      <span className="rounded-full border border-line p-2 text-muted transition-colors group-hover:border-transparent group-hover:bg-accent-solid group-hover:text-white">
                        <ArrowUpRight size={16} />
                      </span>
                    </div>
                    <h3 className="font-display mt-2 text-xl font-semibold tracking-tight sm:text-2xl">
                      {post.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted">
                      {post.summary}
                    </p>
                  </Link>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        )}
      </Section>
    </div>
  );
}
