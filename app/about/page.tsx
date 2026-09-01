import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Section } from "@/components/section";
import { Reveal } from "@/components/reveal";
import { site, education } from "@/data/site";
import { practices } from "@/data/skills";

export const metadata: Metadata = {
  title: "About",
  description:
    "AI engineer working across agentic systems, LLMs, computer vision, medical AI, and MLOps — from research idea to deployed service.",
};

export default function AboutPage() {
  return (
    <div className="pt-12">
      <Section eyebrow="About" title="I build AI systems that survive contact with production.">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_18rem]">
          <Reveal>
            <div className="max-w-prose space-y-5 text-base leading-relaxed">
              <p>
                My work spans <strong>agentic AI</strong>,{" "}
                <strong>large language models and retrieval</strong>,{" "}
                <strong>computer vision</strong>, <strong>medical AI</strong>, and{" "}
                <strong>MLOps</strong> — the full path from a research idea to a
                deployed, observable service.
              </p>
              <p>
                Right now that means multi-agent platforms with real planning and
                governance, safe tooling that lets an agent touch production
                systems without a security team losing sleep, and reliability work
                on medical-imaging models that quietly degrade after deployment. My
                MSc dissertation is on detecting and explaining that drift.
              </p>
              <p className="text-muted">
                What ties it together is a bias toward engineering discipline:
                honest baselines before novel methods, an evaluation harness for
                every project, calibrated confidence over confident guessing, and
                metrics that are measured rather than estimated. I publish negative
                results too — a failed localisation head is still a finding.
              </p>
              <p className="text-muted">
                Before the MSc I completed a B.Tech in Computer Science &amp;
                Engineering in India, specialising in AI and machine learning.
              </p>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <aside className="h-fit rounded-xl border border-line bg-card p-6">
              <h3 className="font-mono text-xs uppercase tracking-widest text-faint">
                Currently
              </h3>
              <ul className="mt-4 space-y-3 text-sm">
                <li className="flex gap-2">
                  <span className="text-accent">→</span> MSc Artificial
                  Intelligence, Guildford, UK
                </li>
                <li className="flex gap-2">
                  <span className="text-accent">→</span> Researching drift
                  detection in medical imaging
                </li>
                <li className="flex gap-2">
                  <span className="text-accent">→</span> Building multi-agent and
                  MCP systems
                </li>
                <li className="flex gap-2">
                  <span className="text-accent">→</span> Based in {site.location}
                </li>
              </ul>
              <Link
                href="/contact"
                className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-accent link-underline"
              >
                Get in touch <ArrowRight size={14} />
              </Link>
            </aside>
          </Reveal>
        </div>
      </Section>

      <Section eyebrow="Education" title="Background." bordered>
        <ol className="space-y-8">
          {education.map((e, i) => (
            <li key={e.title}>
              <Reveal delay={Math.min(i, 3) * 60}>
                <div className="grid gap-1 sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-6">
                  <p className="font-mono text-xs uppercase tracking-widest text-faint sm:pt-1">
                    {e.period}
                  </p>
                  <div>
                    <h3 className="text-base font-semibold">{e.title}</h3>
                    <p className="mt-0.5 text-sm text-accent">{e.org}</p>
                    <p className="mt-2 max-w-prose text-sm text-muted">{e.note}</p>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </Section>

      <Section eyebrow="How I work" title="Principles I hold to." bordered>
        <ul className="grid gap-4 sm:grid-cols-2">
          {practices.map((p, i) => (
            <Reveal key={p} delay={Math.min(i, 3) * 40}>
              <li className="flex h-full gap-3 rounded-xl border border-line bg-card p-5 text-sm leading-relaxed">
                <span className="font-mono text-xs text-accent">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span>{p}</span>
              </li>
            </Reveal>
          ))}
        </ul>
      </Section>
    </div>
  );
}
