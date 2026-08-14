import type { Metadata } from "next";
import Link from "next/link";
import { Section } from "@/components/section";
import { Reveal } from "@/components/reveal";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "AI engineer working across computer vision, medical AI, NLP, LLMs, and MLOps.",
};

export default function AboutPage() {
  return (
    <div className="pt-16">
      <Section eyebrow="about" title="I solve real-world problems with AI.">
        <div className="grid gap-12 lg:grid-cols-[2fr_1fr]">
          <Reveal>
            <div className="space-y-6 text-base leading-relaxed sm:text-lg">
              <p>
                My work spans <strong>computer vision</strong>,{" "}
                <strong>medical AI</strong>,{" "}
                <strong>natural language processing</strong>,{" "}
                <strong>large language models</strong>, and{" "}
                <strong>MLOps</strong> — the full path from research idea to
                deployed system.
              </p>
              <p>
                Currently, my research focuses on building{" "}
                <strong>agentic AI systems</strong> capable of detecting,
                explaining, and mitigating model drift in medical imaging.
                Models degrade quietly after deployment; in healthcare, that
                quiet degradation matters most. I build the systems that
                notice.
              </p>
              <p className="text-muted">
                Outside of research, I care about the engineering that makes
                models useful: reproducible pipelines, honest evaluation,
                calibrated confidence, and deployments that survive contact
                with real data.
              </p>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <aside className="gradient-border glass h-fit rounded-2xl p-6">
              <h3 className="font-mono text-xs uppercase tracking-widest text-muted">
                Currently
              </h3>
              <ul className="mt-4 space-y-3 text-sm">
                <li>
                  <span className="text-accent">→</span> MSc Artificial
                  Intelligence, University of Surrey
                </li>
                <li>
                  <span className="text-accent">→</span> Researching drift
                  detection in medical imaging
                </li>
                <li>
                  <span className="text-accent">→</span> Building agentic
                  LLM systems (text-to-SQL, verifiable RAG)
                </li>
                <li>
                  <span className="text-accent">→</span> Based in{" "}
                  {site.location}
                </li>
              </ul>
              <Link
                href="/experience"
                data-cursor="link"
                className="mt-5 inline-flex items-center gap-1 text-xs font-medium text-accent hover:underline"
              >
                Full experience & education →
              </Link>
            </aside>
          </Reveal>
        </div>
      </Section>
    </div>
  );
}
