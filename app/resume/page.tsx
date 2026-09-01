import type { Metadata } from "next";
import { Download, Github, Linkedin, Mail } from "lucide-react";
import { site, education } from "@/data/site";
import { projects } from "@/data/projects";
import { skillGroups } from "@/data/skills";
import { PrintButton } from "@/components/print-button";

export const metadata: Metadata = {
  title: "Résumé",
  description: `Résumé of ${site.name}, ${site.role}.`,
};

const featured = projects.filter((p) => p.featured);

export default function ResumePage() {
  return (
    <div className="pt-14">
      <div className="mx-auto max-w-page px-4 py-12 sm:px-6">
        {/* Toolbar */}
        <div className="no-print mb-10 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
              Résumé
            </p>
            <h1 className="mt-2 text-2xl font-semibold tracking-tightish">
              One page, on screen or on paper.
            </h1>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={site.links.resume}
              className="inline-flex items-center gap-2 rounded-lg bg-accent-solid px-4 py-2.5 text-sm font-medium text-accent-fg transition-opacity hover:opacity-90"
            >
              <Download size={15} /> Download PDF
            </a>
            <PrintButton />
          </div>
        </div>

        {/* Résumé document */}
        <article className="print-container mx-auto max-w-3xl rounded-xl border border-line bg-card p-8 sm:p-12">
          <header className="border-b border-line pb-6">
            <h2 className="text-2xl font-semibold tracking-tightish">
              {site.name}
            </h2>
            <p className="mt-1 text-sm text-accent">{site.role}</p>
            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-xs text-muted">
              <span className="inline-flex items-center gap-1.5">
                <Mail size={12} /> {site.email}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Github size={12} /> github.com/dariyaDeepanshu
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Linkedin size={12} /> linkedin.com/in/dariyadeepanshu
              </span>
              <span>{site.location}</span>
            </div>
          </header>

          <Block title="Summary">
            <p className="text-sm leading-relaxed text-muted">
              AI/ML engineer building production-grade systems end to end — from
              research and evaluation to deployed, observable services. Depth in
              agentic AI and multi-agent orchestration, LLM infrastructure and
              retrieval, computer vision, and MLOps. Every project ships with a
              real evaluation harness and honest metrics.
            </p>
          </Block>

          <Block title="Education">
            <ul className="space-y-4">
              {education.map((e) => (
                <li key={e.title}>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                    <p className="text-sm font-semibold">{e.title}</p>
                    <p className="font-mono text-xs text-faint">{e.period}</p>
                  </div>
                  <p className="text-sm text-accent">{e.org}</p>
                  <p className="mt-1 text-xs text-muted">{e.note}</p>
                </li>
              ))}
            </ul>
          </Block>

          <Block title="Selected projects">
            <ul className="space-y-4">
              {featured.map((p) => (
                <li key={p.slug}>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                    <p className="text-sm font-semibold">
                      {p.title}
                      <span className="ml-2 font-normal text-faint">
                        — {p.category}
                      </span>
                    </p>
                    <p className="font-mono text-xs text-faint">{p.year}</p>
                  </div>
                  <p className="mt-1 text-sm text-muted">{p.tagline}</p>
                  <ul className="mt-1.5 space-y-1">
                    {p.highlights.slice(0, 2).map((h, i) => (
                      <li
                        key={i}
                        className="flex gap-2 text-xs leading-relaxed text-muted"
                      >
                        <span className="text-accent">•</span>
                        {h}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-xs text-faint">
              Six further projects (support triage, contract extraction,
              text-to-SQL, financial QA, video action recognition, dialect-robust
              NLP) with full case studies at {site.url}/projects.
            </p>
          </Block>

          <Block title="Technical skills">
            <dl className="space-y-2">
              {skillGroups.map((g) => (
                <div
                  key={g.id}
                  className="grid gap-1 sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-3"
                >
                  <dt className="text-xs font-semibold">{g.title}</dt>
                  <dd className="text-xs text-muted">{g.items.join(", ")}</dd>
                </div>
              ))}
            </dl>
          </Block>
        </article>

        <p className="no-print mx-auto mt-6 max-w-3xl text-xs text-faint">
          The Download PDF button serves <code>/public/resume.pdf</code>. Until you
          add that file, use your browser&apos;s &ldquo;Print → Save as PDF&rdquo;
          via the Print button — the layout above is print-optimised.
        </p>
      </div>
    </div>
  );
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="border-b border-line py-6 last:border-b-0 last:pb-0">
      <h3 className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-accent">
        {title}
      </h3>
      {children}
    </section>
  );
}
