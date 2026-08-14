import Link from "next/link";
import { ArrowRight, FileText, Github, Linkedin } from "lucide-react";
import { TypingText } from "@/components/typing-text";
import { StatCounter } from "@/components/stat-counter";
import { ProjectCard } from "@/components/project-card";
import { Reveal } from "@/components/reveal";
import { Section } from "@/components/section";
import { KineticText } from "@/components/kinetic-text";
import { Magnetic } from "@/components/magnetic";
import { GithubActivity } from "@/components/github-activity";
import { HeroSceneLoader } from "@/components/hero-scene-loader";
import { site, stats, journey } from "@/data/site";
import { projects } from "@/data/projects";

// Bento sizing for the stats grid — literal classes so Tailwind's scanner picks them up.
const statSpans = [
  "sm:col-span-2",
  "sm:col-span-1",
  "sm:col-span-1",
  "sm:col-span-2",
  "sm:col-span-2",
  "sm:col-span-1",
];

export default function HomePage() {
  const featured = projects.filter((p) => p.featured);

  return (
    <>
      {/* Hero */}
      <section className="relative flex min-h-screen items-center overflow-hidden">
        <div aria-hidden className="absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute left-[8%] top-[-12%] h-[34rem] w-[34rem] rounded-full bg-accent/20 blur-[130px]" />
          <div
            className="absolute bottom-[-18%] right-[4%] h-[28rem] w-[28rem] animate-float rounded-full bg-accent-2/20 blur-[130px]"
            style={{ animationDelay: "-3s" }}
          />
        </div>
        <HeroSceneLoader />
        <div className="relative mx-auto w-full max-w-page px-4 pt-24">
          <p className="font-mono text-sm text-muted">
            {site.name} · <TypingText words={site.typingRoles} />
          </p>
          <h1 className="font-display mt-6 max-w-5xl text-[clamp(2.75rem,8vw,6.5rem)] font-semibold leading-[1.02] tracking-tight">
            {site.headline.map((line, i) => (
              <KineticText
                key={line}
                text={line}
                delay={i * 0.12}
                className="gradient-text gradient-text-animate block text-balance"
              />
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
            <Magnetic>
              <Link
                href="/projects"
                data-cursor="link"
                className="inline-flex items-center gap-2 rounded-xl bg-accent-solid px-5 py-3 text-sm font-medium text-white"
              >
                View projects <ArrowRight size={16} />
              </Link>
            </Magnetic>
            <Magnetic>
              <Link
                href="/resume"
                data-cursor="link"
                className="glass inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-medium"
              >
                <FileText size={16} /> Resume
              </Link>
            </Magnetic>
            <Magnetic>
              <a
                href={site.links.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                data-cursor="link"
                className="glass block rounded-xl p-3"
              >
                <Github size={16} />
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href={site.links.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                data-cursor="link"
                className="glass block rounded-xl p-3"
              >
                <Linkedin size={16} />
              </a>
            </Magnetic>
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

      {/* Stats — bento grid */}
      <Section eyebrow="by the numbers">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 50} className={statSpans[i] ?? ""}>
              <div className="glass h-full rounded-2xl p-6">
                <StatCounter {...s} />
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Live GitHub activity */}
      <Section eyebrow="live" title="What I've been building lately.">
        <GithubActivity />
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
            data-cursor="link"
            className="inline-flex items-center gap-2 text-sm font-medium text-accent hover:underline"
          >
            All projects <ArrowRight size={15} />
          </Link>
        </div>
      </Section>
    </>
  );
}
