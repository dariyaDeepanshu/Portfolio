import type { Metadata } from "next";
import { Briefcase } from "lucide-react";
import { Section } from "@/components/section";
import { Reveal } from "@/components/reveal";
import { EmptyState } from "@/components/empty-state";
import { education, work } from "@/data/experience";

export const metadata: Metadata = {
  title: "Experience",
  description: "Education and work history.",
};

export default function ExperiencePage() {
  return (
    <div className="pt-16">
      <Section eyebrow="education" title="Where the AI grounding came from.">
        <ol className="relative border-l border-line">
          {education.map((item, i) => (
            <li key={item.title} className="relative pb-10 pl-8 last:pb-0">
              <span
                aria-hidden
                className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full bg-accent-solid"
              />
              <Reveal delay={i * 60}>
                <p className="font-mono text-xs text-accent">{item.period}</p>
                <h3 className="font-display mt-1 text-lg font-semibold">
                  {item.title}
                </h3>
                <p className="text-sm text-muted">
                  {item.org}
                  {item.location ? ` · ${item.location}` : ""}
                </p>
                <ul className="mt-3 space-y-1.5">
                  {item.points.map((point) => (
                    <li key={point} className="text-sm leading-relaxed text-muted">
                      {point}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </li>
          ))}
        </ol>
      </Section>

      <Section eyebrow="work" title="Professional experience.">
        {work.length === 0 ? (
          <Reveal>
            <EmptyState
              icon={Briefcase}
              title="Work history — coming soon"
              description="Role-by-role experience will be published here once it's ready. In the meantime, the projects page has full case studies with real, measured results."
            />
          </Reveal>
        ) : (
          <ol className="relative border-l border-line">
            {work.map((item, i) => (
              <li key={item.title} className="relative pb-10 pl-8 last:pb-0">
                <span
                  aria-hidden
                  className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full bg-accent-solid"
                />
                <Reveal delay={i * 60}>
                  <p className="font-mono text-xs text-accent">{item.period}</p>
                  <h3 className="font-display mt-1 text-lg font-semibold">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted">
                    {item.org}
                    {item.location ? ` · ${item.location}` : ""}
                  </p>
                  <ul className="mt-3 space-y-1.5">
                    {item.points.map((point) => (
                      <li key={point} className="text-sm leading-relaxed text-muted">
                        {point}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              </li>
            ))}
          </ol>
        )}
      </Section>
    </div>
  );
}
