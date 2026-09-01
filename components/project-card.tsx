import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Project } from "@/data/projects";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group flex h-full flex-col rounded-xl border border-line bg-card p-6 transition-colors duration-200 hover:border-[rgb(var(--accent)/0.5)] sm:p-7"
    >
      <div className="flex items-center justify-between gap-3">
        <span className="font-mono text-xs uppercase tracking-widest text-accent">
          {project.category}
        </span>
        <span className="font-mono text-xs text-faint">{project.year}</span>
      </div>

      <h3 className="mt-4 text-lg font-semibold tracking-tightish">
        {project.title}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">{project.tagline}</p>

      {project.status && (
        <p className="mt-3 inline-flex w-fit items-center rounded-full bg-subtle px-2.5 py-1 text-[11px] font-medium text-muted">
          {project.status}
        </p>
      )}

      <ul className="mt-5 flex flex-wrap gap-1.5">
        {project.tags.slice(0, 5).map((tag) => (
          <li
            key={tag}
            className="rounded border border-line px-2 py-0.5 font-mono text-[11px] text-faint"
          >
            {tag}
          </li>
        ))}
      </ul>

      <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-accent">
        Read case study
        <ArrowRight
          size={15}
          className="transition-transform duration-200 group-hover:translate-x-1"
        />
      </span>
    </Link>
  );
}
