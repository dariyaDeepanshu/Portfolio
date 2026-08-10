import type { Metadata } from "next";
import { Section } from "@/components/section";
import { Reveal } from "@/components/reveal";
import { ProjectCard } from "@/components/project-card";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "AI projects across medical imaging, video recognition, RAG, and NLP.",
};

export default function ProjectsPage() {
  return (
    <div className="pt-16">
      <Section
        eyebrow="projects"
        title="From research idea to running system."
      >
        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((p, i) => (
            <Reveal key={p.slug} delay={i * 70}>
              <ProjectCard project={p} />
            </Reveal>
          ))}
        </div>
      </Section>
    </div>
  );
}
