import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Github } from "lucide-react";
import { projects, getProject } from "@/data/projects";
import { Reveal } from "@/components/reveal";
import { KineticText } from "@/components/kinetic-text";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.summary,
    openGraph: { title: project.title, description: project.summary },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  return (
    <article className="mx-auto max-w-3xl px-4 pb-24 pt-32">
      <Link
        href="/projects"
        data-cursor="link"
        className="inline-flex items-center gap-2 font-mono text-xs text-muted transition-colors hover:text-accent"
      >
        <ArrowLeft size={14} /> all projects
      </Link>

      <header className="mt-8">
        <p className="font-mono text-xs text-accent">{project.year}</p>
        <h1 className="font-display mt-3 text-[clamp(2rem,6vw,3.75rem)] font-semibold leading-[1.05] tracking-tight text-balance">
          <KineticText text={project.title} />
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-muted">
          {project.summary}
        </p>
        <ul className="mt-6 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-full border border-line px-2.5 py-1 font-mono text-[11px] text-muted"
            >
              {tag}
            </li>
          ))}
        </ul>
        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            data-cursor="link"
            className="glass mt-8 inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition-transform hover:-translate-y-0.5"
          >
            <Github size={15} /> View source
          </a>
        )}
      </header>

      <div className="mt-14 space-y-14">
        {project.sections.map((section) => (
          <Reveal key={section.heading}>
            <section>
              <h2 className="font-display text-xl font-semibold sm:text-2xl">
                {section.heading}
              </h2>
              <div className="mt-4 space-y-4 text-base leading-relaxed text-muted">
                {section.body.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>
            </section>
          </Reveal>
        ))}
      </div>
    </article>
  );
}
