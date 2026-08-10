import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group glass relative block rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_60px_-20px_rgb(var(--accent)/0.35)] sm:p-8"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="font-mono text-xs text-muted">{project.year}</p>
          <h3 className="font-display mt-2 text-xl font-semibold tracking-tight sm:text-2xl">
            {project.title}
          </h3>
        </div>
        <span className="rounded-full border border-line p-2 text-muted transition-colors group-hover:border-transparent group-hover:bg-accent-solid group-hover:text-white">
          <ArrowUpRight size={16} />
        </span>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-muted">
        {project.summary}
      </p>
      <ul className="mt-5 flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <li
            key={tag}
            className="rounded-full border border-line px-2.5 py-1 font-mono text-[11px] text-muted"
          >
            {tag}
          </li>
        ))}
      </ul>
    </Link>
  );
}
