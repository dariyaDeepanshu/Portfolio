"use client";

import { useMemo, useState } from "react";
import { ProjectCard } from "./project-card";
import type { Project } from "@/data/projects";

export function ProjectFilter({ projects }: { projects: Project[] }) {
  const categories = useMemo(() => {
    const set = new Set(projects.map((p) => p.category));
    return ["All", ...Array.from(set)];
  }, [projects]);

  const [active, setActive] = useState("All");
  const shown =
    active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setActive(c)}
            aria-pressed={active === c}
            className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
              active === c
                ? "border-transparent bg-accent-solid text-accent-fg"
                : "border-line text-muted hover:border-[rgb(var(--accent)/0.5)] hover:text-[rgb(var(--fg))]"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {shown.map((p) => (
          <ProjectCard key={p.slug} project={p} />
        ))}
      </div>
    </div>
  );
}
