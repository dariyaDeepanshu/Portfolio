import type { Metadata } from "next";
import { Section } from "@/components/section";
import { ProjectGrid } from "@/components/project-grid";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "AI projects across medical imaging, video recognition, RAG, agentic systems, and NLP.",
};

export default function ProjectsPage() {
  return (
    <div className="pt-16">
      <Section
        eyebrow="projects"
        title="From research idea to running system."
      >
        <ProjectGrid projects={projects} />
      </Section>
    </div>
  );
}
