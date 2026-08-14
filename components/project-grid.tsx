"use client";

import { useMemo, useState } from "react";
import { ProjectCard } from "@/components/project-card";
import { Reveal } from "@/components/reveal";
import type { Project } from "@/data/projects";

/** Filter chips only surface tags shared by 2+ projects — keeps the row meaningful, not a 40-tag wall. */
function frequentTags(projects: Project[], minCount = 2) {
  const counts = new Map<string, number>();
  for (const p of projects) {
    for (const tag of p.tags) counts.set(tag, (counts.get(tag) ?? 0) + 1);
  }
  return Array.from(counts.entries())
    .filter(([, count]) => count >= minCount)
    .sort((a, b) => b[1] - a[1])
    .map(([tag]) => tag);
}

export function ProjectGrid({ projects }: { projects: Project[] }) {
  const tags = useMemo(() => frequentTags(projects), [projects]);
  const [active, setActive] = useState<string | null>(null);
  const filtered = active ? projects.filter((p) => p.tags.includes(active)) : projects;

  return (
    <div>
      <div className="mb-8 flex flex-wrap gap-2">
        <button
          onClick={() => setActive(null)}
          data-cursor="link"
          className={`rounded-full px-3.5 py-1.5 font-mono text-xs transition-colors ${
            active === null ? "bg-accent-solid text-white" : "glass text-muted hover:text-[rgb(var(--fg))]"
          }`}
        >
          All
        </button>
        {tags.map((tag) => (
          <button
            key={tag}
            onClick={() => setActive(tag)}
            data-cursor="link"
            className={`rounded-full px-3.5 py-1.5 font-mono text-xs transition-colors ${
              active === tag ? "bg-accent-solid text-white" : "glass text-muted hover:text-[rgb(var(--fg))]"
            }`}
          >
            {tag}
          </button>
        ))}
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        {filtered.map((p, i) => (
          <Reveal key={p.slug} delay={i * 50}>
            <ProjectCard project={p} />
          </Reveal>
        ))}
      </div>
    </div>
  );
}
