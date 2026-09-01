import type { Metadata } from "next";
import { Section } from "@/components/section";
import { Reveal } from "@/components/reveal";
import { skillGroups } from "@/data/skills";

export const metadata: Metadata = {
  title: "Skills",
  description:
    "Languages, ML and deep learning, LLMs and agents, computer vision, MLOps, backend, and cloud.",
};

export default function SkillsPage() {
  return (
    <div className="pt-12">
      <Section
        eyebrow="Skills"
        title="The tools, and what they're for."
        lead="Grouped by what they do rather than by hype. Everything here has shipped in a real project — the case studies show where."
      >
        <div className="grid gap-5 md:grid-cols-2">
          {skillGroups.map((group, i) => (
            <Reveal key={group.id} delay={Math.min(i, 3) * 50}>
              <article className="h-full rounded-xl border border-line bg-card p-6 sm:p-7">
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-xs text-accent">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h2 className="text-base font-semibold">{group.title}</h2>
                </div>
                <p className="mt-2 text-sm text-muted">{group.note}</p>
                <ul className="mt-5 flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded border border-line px-2 py-1 font-mono text-[11px] text-muted"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>
    </div>
  );
}
