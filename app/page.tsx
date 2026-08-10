import Link from "next/link";
import { ArrowRight, FileText, Github, Linkedin } from "lucide-react";
import { NeuralCanvas } from "@/components/neural-canvas";
import { TypingText } from "@/components/typing-text";
import { StatCounter } from "@/components/stat-counter";
import { ProjectCard } from "@/components/project-card";
import { Reveal } from "@/components/reveal";
import { Section } from "@/components/section";
import { site, stats, journey } from "@/data/site";
import { projects } from "@/data/projects";

export default function HomePage() {
  const featured = projects.filter((p) => p.featured);

  return (
    <>
      {/* Hero */}
      <section className="relative flex min-h-screen items-center overflow-hidden">
        <NeuralCanvas />
        <div className="relative mx-auto w-full max-w-page px-4 pt-24">
          <p className="font-mono text-sm text-muted">
            {site.name} · <TypingText words={site.typingRoles} />
          </p>
          <h1 className="font-display mt-6 max-w-4xl text-4xl font-semibold leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">
            {site.headline.map((line, i) => (
              <span key={i} className="block">
                {line}
              </span>
            ))}
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            {site.tagline}
          </p>
          <ul className="mt-8 flex flex-wrap gap-2">
            {site.focusAreas.map((area) => (
              <li
                key={area}
                className="glass rounded-full px-3.5 py-1.5 font-mono text-xs"
              >
                {area}
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 rounded-xl bg-accent-solid px-5 py-3 text-sm font-medium text-white transition-transform hover:-translate-y-0.5"
            >
              View projects <ArrowRight size={16} />
            </Link>
            <Link
              href="/resume"
              className="glass inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-medium transition-transform hover:-translate-y-0.5"
            >
              <FileText size={16} /> Resume
            </Link>
            <a
              href={site.links.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="glass rounded-xl p-3 transition-transform hover:-translate-y-0.5"
            >
              <Github size={16} />
            </a>
            <a
              href={site.links.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="glass rounded-xl p-3 transition-transform hover:-translate-y-0.5"
            >
              <Linkedin size={16} />
            </a>
          </div>
        </div>
      </section>

      {/* Journey timeline */}
      <Section eyebrow="journey" title="From computer science to agentic AI.">
        <ol className="relative border-l border-line">
          {journey.map((step, i) => (
            <li key={step.year} className="relative pb-10 pl-8 last:pb-0">
              <span
                aria-hidden
                className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full bg-accent-solid"
              />
              <Reveal delay={i * 60}>
                <p className="font-mono text-xs text-accent">{step.year}</p>
                <h3 className="font-display mt-1 text-lg font-semibold">
                  {step.title}
                </h3>
                <p className="mt-1 text-sm text-muted">{step.note}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </Section>

      {/* Stats */}
      <Section eyebrow="by the numbers">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3">
          {stats.map((s) => (
            <StatCounter key={s.label} {...s} />
          ))}
        </div>
      </Section>

      {/* Featured projects */}
      <Section eyebrow="featured work" title="Selected projects.">
        <div className="grid gap-6 md:grid-cols-2">
          {featured.map((p, i) => (
            <Reveal key={p.slug} delay={i * 80}>
              <ProjectCard project={p} />
            </Reveal>
          ))}
        </div>
        <div className="mt-10">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-sm font-medium text-accent hover:underline"
          >
            All projects <ArrowRight size={15} />
          </Link>
        </div>
      </Section>
    </>
  );
}
