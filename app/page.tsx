import Link from "next/link";
import { ArrowRight, Download, Github, Linkedin, Mail } from "lucide-react";
import { StatCounter } from "@/components/stat-counter";
import { ProjectCard } from "@/components/project-card";
import { Reveal } from "@/components/reveal";
import { Section } from "@/components/section";
import { site, stats, journey } from "@/data/site";
import { featuredProjects } from "@/data/projects";
import { skillGroups } from "@/data/skills";

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-line bg-subtle">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-[0.5] [background-image:linear-gradient(rgb(var(--line))_1px,transparent_1px),linear-gradient(90deg,rgb(var(--line))_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_at_top,black,transparent_75%)]"
        />
        <div className="relative mx-auto max-w-page px-4 pb-16 pt-28 sm:px-6 sm:pb-20 sm:pt-36">
          {site.availability.open && (
            <p className="animate-fade-in inline-flex items-center gap-2 rounded-full border border-line bg-card px-3 py-1 text-xs text-muted">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              {site.availability.text}
            </p>
          )}
          <p className="mt-8 font-mono text-sm uppercase tracking-[0.2em] text-accent">
            {site.name}
          </p>
          <h1 className="mt-4 max-w-3xl text-3xl font-semibold leading-[1.15] tracking-tightish sm:text-4xl lg:text-[2.75rem]">
            {site.role} building production AI systems — from research and
            evaluation to deployed, observable services.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            {site.intro}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 rounded-lg bg-accent-solid px-5 py-2.5 text-sm font-medium text-accent-fg transition-opacity hover:opacity-90"
            >
              View projects <ArrowRight size={16} />
            </Link>
            <a
              href={site.links.resume}
              className="inline-flex items-center gap-2 rounded-lg border border-line bg-card px-5 py-2.5 text-sm font-medium transition-colors hover:border-[rgb(var(--accent)/0.5)]"
            >
              <Download size={15} /> Download résumé
            </a>
            <div className="flex items-center gap-1">
              {[
                { href: site.links.github, icon: Github, label: "GitHub" },
                { href: site.links.linkedin, icon: Linkedin, label: "LinkedIn" },
                { href: site.links.email, icon: Mail, label: "Email" },
              ].map(({ href, icon: Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("mailto") ? undefined : "_blank"}
                  rel="noreferrer"
                  aria-label={label}
                  className="grid h-10 w-10 place-items-center rounded-lg border border-line bg-card text-muted transition-colors hover:border-[rgb(var(--accent)/0.5)] hover:text-[rgb(var(--fg))]"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          <ul className="mt-10 flex flex-wrap gap-2">
            {site.focusAreas.map((area) => (
              <li
                key={area}
                className="rounded-full border border-line bg-card px-3 py-1 font-mono text-xs text-muted"
              >
                {area}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Stats */}
      <div className="border-b border-line bg-subtle">
        <div className="mx-auto grid max-w-page grid-cols-2 gap-x-6 gap-y-8 px-4 py-12 sm:grid-cols-4 sm:px-6 sm:py-14">
          {stats.map((s) => (
            <StatCounter key={s.label} {...s} />
          ))}
        </div>
      </div>

      {/* Featured work */}
      <Section
        eyebrow="Selected work"
        title="Systems built end to end — and measured honestly."
        lead="Each project below has a real evaluation harness, documented metrics, and a deployment story. Click through for the full engineering case study."
      >
        <div className="grid gap-5 md:grid-cols-2">
          {featuredProjects.map((p, i) => (
            <Reveal key={p.slug} delay={Math.min(i, 3) * 60}>
              <ProjectCard project={p} />
            </Reveal>
          ))}
        </div>
        <div className="mt-10">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-sm font-medium text-accent link-underline"
          >
            All projects <ArrowRight size={15} />
          </Link>
        </div>
      </Section>

      {/* How I work / journey */}
      <Section
        eyebrow="Trajectory"
        title="From computer-science foundations to agentic systems."
        bordered
      >
        <ol className="relative space-y-8 border-l border-line">
          {journey.map((step, i) => (
            <li key={step.year} className="relative pl-8">
              <span
                aria-hidden
                className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full bg-accent-solid"
              />
              <Reveal delay={Math.min(i, 3) * 50}>
                <p className="font-mono text-xs uppercase tracking-widest text-accent">
                  {step.year}
                </p>
                <h3 className="mt-1 text-base font-semibold">{step.title}</h3>
                <p className="mt-1 text-sm text-muted">{step.note}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </Section>

      {/* Skills preview */}
      <Section
        eyebrow="Toolkit"
        title="What I build with."
        bordered
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.slice(0, 6).map((g, i) => (
            <Reveal key={g.id} delay={Math.min(i, 3) * 50}>
              <div className="h-full rounded-xl border border-line bg-card p-5">
                <h3 className="text-sm font-semibold">{g.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {g.items.join(" · ")}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
        <div className="mt-8">
          <Link
            href="/skills"
            className="inline-flex items-center gap-2 text-sm font-medium text-accent link-underline"
          >
            Full skill breakdown <ArrowRight size={15} />
          </Link>
        </div>
      </Section>

      {/* CTA */}
      <section className="border-t border-line bg-subtle">
        <div className="mx-auto max-w-page px-4 py-20 text-center sm:px-6 sm:py-28">
          <Reveal>
            <h2 className="text-2xl font-semibold tracking-tightish sm:text-3xl">
              Hiring for AI/ML? Let&apos;s talk.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base text-muted">
              I&apos;m open to full-time roles, internships, and freelance work in
              AI engineering, applied ML, and LLM systems.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-lg bg-accent-solid px-5 py-2.5 text-sm font-medium text-accent-fg transition-opacity hover:opacity-90"
              >
                Get in touch <ArrowRight size={16} />
              </Link>
              <Link
                href="/resume"
                className="inline-flex items-center gap-2 rounded-lg border border-line bg-card px-5 py-2.5 text-sm font-medium transition-colors hover:border-[rgb(var(--accent)/0.5)]"
              >
                View résumé
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
