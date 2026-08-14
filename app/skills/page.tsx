import type { Metadata } from "next";
import { Section } from "@/components/section";
import { Reveal } from "@/components/reveal";
import { TiltCard } from "@/components/tilt-card";
import { skillGroups } from "@/data/skills";

export const metadata: Metadata = {
  title: "Skills",
  description:
    "AI, computer vision, LLMs, backend, MLOps, and cloud technologies.",
};

export default function SkillsPage() {
  return (
    <div className="pt-16">
      <Section eyebrow="skills" title="The tools I build with.">
        <div className="grid gap-6 md:grid-cols-2">
          {skillGroups.map((group, i) => (
            <Reveal key={group.id} delay={i * 70}>
              <TiltCard className="h-full">
                <article className="glass group h-full rounded-2xl p-6 transition-shadow duration-300 hover:shadow-[0_16px_50px_-20px_rgb(var(--accent)/0.3)] sm:p-8">
                  <p className="font-mono text-xs text-accent">{`0${i + 1}`}</p>
                  <h2 className="font-display mt-2 text-xl font-semibold">
                    {group.title}
                  </h2>
                  <p className="mt-1 text-sm text-muted">{group.note}</p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-full border border-line px-3 py-1.5 font-mono text-xs text-muted transition-colors hover:border-transparent hover:bg-accent-solid hover:text-white"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </Section>
    </div>
  );
}
