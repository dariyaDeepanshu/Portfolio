import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Github } from "lucide-react";
import { projects, getProject } from "@/data/projects";
import { site } from "@/data/site";
import { Reveal } from "@/components/reveal";
import { ReadingProgress } from "@/components/reading-progress";
import { CaseNav, type NavItem } from "@/components/case-nav";
import { slugify } from "@/lib/slug";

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
    openGraph: {
      title: `${project.title} · ${site.name}`,
      description: project.summary,
      type: "article",
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const idx = projects.findIndex((p) => p.slug === slug);
  const next = projects[(idx + 1) % projects.length];
  const prev = projects[(idx - 1 + projects.length) % projects.length];

  const navItems: NavItem[] = [
    { id: "glance", label: "At a glance" },
    ...(project.metrics.length
      ? [{ id: "key-numbers", label: "Key numbers" }]
      : []),
    { id: "stack", label: "Tech stack" },
    ...project.sections.map((s) => ({ id: slugify(s.heading), label: s.heading })),
  ];

  return (
    <>
      <ReadingProgress />

      <article className="pt-14">
        {/* Header */}
        <header className="border-b border-line bg-subtle">
          <div className="mx-auto max-w-page px-4 py-14 sm:px-6 sm:py-20">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 font-mono text-xs text-muted transition-colors hover:text-accent"
            >
              <ArrowLeft size={14} /> All projects
            </Link>

            <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs uppercase tracking-widest">
              <span className="text-accent">{project.category}</span>
              <span className="text-faint">/</span>
              <span className="text-faint">{project.year}</span>
            </div>

            <h1 className="mt-4 max-w-3xl text-3xl font-semibold tracking-tightish sm:text-4xl">
              {project.title}
            </h1>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
              {project.tagline}
            </p>

            <dl className="mt-8 grid gap-x-8 gap-y-4 sm:grid-cols-3">
              {project.status && (
                <div>
                  <dt className="font-mono text-xs uppercase tracking-widest text-faint">
                    Status
                  </dt>
                  <dd className="mt-1 text-sm">{project.status}</dd>
                </div>
              )}
              <div>
                <dt className="font-mono text-xs uppercase tracking-widest text-faint">
                  Role
                </dt>
                <dd className="mt-1 text-sm">{project.role}</dd>
              </div>
              <div>
                <dt className="font-mono text-xs uppercase tracking-widest text-faint">
                  Timeline
                </dt>
                <dd className="mt-1 text-sm">{project.timeline}</dd>
              </div>
            </dl>

            <div className="mt-8 flex flex-wrap gap-3">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-accent-solid px-4 py-2.5 text-sm font-medium text-accent-fg transition-opacity hover:opacity-90"
                >
                  <Github size={15} /> View source
                </a>
              )}
              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-line bg-card px-4 py-2.5 text-sm font-medium transition-colors hover:border-[rgb(var(--accent)/0.5)]"
                >
                  <ArrowUpRight size={15} /> Live demo
                </a>
              )}
            </div>
          </div>
        </header>

        {/* Body */}
        <div className="mx-auto max-w-page px-4 py-14 sm:px-6 sm:py-20">
          <div className="grid gap-12 lg:grid-cols-[200px_minmax(0,1fr)] lg:gap-16">
            <div className="lg:pt-1">
              <CaseNav items={navItems} />
            </div>

            <div className="min-w-0 max-w-prose">
              {/* At a glance */}
              <section id="glance" className="scroll-mt-24">
                <h2 className="text-xl font-semibold tracking-tightish">
                  At a glance
                </h2>
                <p className="mt-4 leading-relaxed text-muted">{project.summary}</p>
                <ul className="mt-6 space-y-3">
                  {project.highlights.map((h, i) => (
                    <li key={i} className="flex gap-3 text-sm leading-relaxed">
                      <span
                        aria-hidden
                        className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-accent-solid"
                      />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </section>

              {/* Key numbers */}
              {project.metrics.length > 0 && (
                <Reveal
                  as="section"
                  className="mt-14 scroll-mt-24"
                >
                  <div id="key-numbers">
                    <h2 className="text-xl font-semibold tracking-tightish">
                      Key numbers
                    </h2>
                    <div className="mt-6 grid gap-px overflow-hidden rounded-xl border border-line bg-[rgb(var(--line))] sm:grid-cols-2">
                      {project.metrics.map((m) => (
                        <div key={m.label} className="bg-card p-5">
                          <p className="text-2xl font-semibold tracking-tightish text-accent">
                            {m.value}
                          </p>
                          <p className="mt-1 text-sm font-medium">{m.label}</p>
                          {m.note && (
                            <p className="mt-1 text-xs text-faint">{m.note}</p>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </Reveal>
              )}

              {/* Tech stack */}
              <Reveal as="section" className="mt-14 scroll-mt-24">
                <div id="stack">
                  <h2 className="text-xl font-semibold tracking-tightish">
                    Tech stack
                  </h2>
                  <dl className="mt-6 space-y-5">
                    {project.stack.map((g) => (
                      <div
                        key={g.group}
                        className="grid gap-2 sm:grid-cols-[140px_minmax(0,1fr)] sm:gap-4"
                      >
                        <dt className="font-mono text-xs uppercase tracking-widest text-faint sm:pt-1">
                          {g.group}
                        </dt>
                        <dd className="flex flex-wrap gap-1.5">
                          {g.items.map((it) => (
                            <span
                              key={it}
                              className="rounded border border-line px-2 py-0.5 font-mono text-[11px] text-muted"
                            >
                              {it}
                            </span>
                          ))}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </Reveal>

              {/* Narrative sections */}
              <div className="mt-16 space-y-14">
                {project.sections.map((s) => (
                  <Reveal as="section" key={s.heading} className="scroll-mt-24">
                    <div id={slugify(s.heading)}>
                      <h2 className="text-xl font-semibold tracking-tightish">
                        {s.heading}
                      </h2>
                      <div className="mt-4 space-y-4 leading-relaxed text-muted">
                        {s.body.map((p, i) => (
                          <p key={i}>{p}</p>
                        ))}
                      </div>
                      {s.bullets && (
                        <ul className="mt-4 space-y-2">
                          {s.bullets.map((b, i) => (
                            <li
                              key={i}
                              className="flex gap-3 text-sm leading-relaxed text-muted"
                            >
                              <span
                                aria-hidden
                                className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-[rgb(var(--faint))]"
                              />
                              <span>{b}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </Reveal>
                ))}
              </div>

              {/* Source CTA */}
              {project.github && (
                <div className="mt-16 rounded-xl border border-line bg-subtle p-6">
                  <p className="text-sm font-medium">Want the details?</p>
                  <p className="mt-1 text-sm text-muted">
                    The full source, READMEs, evaluation harnesses, and results
                    are on GitHub.
                  </p>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-accent link-underline"
                  >
                    <Github size={15} /> {project.github.replace("https://", "")}
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Prev / next */}
        <nav className="border-t border-line">
          <div className="mx-auto grid max-w-page sm:grid-cols-2">
            <Link
              href={`/projects/${prev.slug}`}
              className="group flex flex-col gap-1 border-b border-line px-4 py-8 transition-colors hover:bg-subtle sm:border-b-0 sm:border-r sm:px-6"
            >
              <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-faint">
                <ArrowLeft size={13} /> Previous
              </span>
              <span className="font-medium group-hover:text-accent">
                {prev.title}
              </span>
            </Link>
            <Link
              href={`/projects/${next.slug}`}
              className="group flex flex-col items-start gap-1 px-4 py-8 transition-colors hover:bg-subtle sm:items-end sm:px-6 sm:text-right"
            >
              <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-faint">
                Next <ArrowRight size={13} />
              </span>
              <span className="font-medium group-hover:text-accent">
                {next.title}
              </span>
            </Link>
          </div>
        </nav>
      </article>
    </>
  );
}
