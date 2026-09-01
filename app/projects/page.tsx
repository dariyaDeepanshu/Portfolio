import type { Metadata } from "next";
import { Section } from "@/components/section";
import { ProjectFilter } from "@/components/project-filter";
import { projects } from "@/data/projects";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Engineering case studies across agentic AI, LLM infrastructure, computer vision, applied ML, and MLOps.",
};

export default function ProjectsPage() {
  return (
    <div className="pt-12">
      <Section
        eyebrow="Projects"
        title="Ten deep-dives, one engineering standard."
        lead="Every card links to a full case study: the problem, the approach, the architecture, the numbers, and what I took away. All source is on GitHub."
      >
        <ProjectFilter projects={projects} />

        <p className="mt-12 text-sm text-muted">
          More work — including earlier RAG and fitness-tracking projects — lives
          on{" "}
          <a
            href={site.links.github}
            target="_blank"
            rel="noreferrer"
            className="font-medium text-accent link-underline"
          >
            GitHub
          </a>
          .
        </p>
      </Section>
    </div>
  );
}
