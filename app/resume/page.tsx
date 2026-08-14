import type { Metadata } from "next";
import { Linkedin, Mail } from "lucide-react";
import { Section } from "@/components/section";
import { Magnetic } from "@/components/magnetic";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Resume",
  description: "Resume of Deepanshu Dariya, AI Engineer.",
};

export default function ResumePage() {
  return (
    <div className="pt-16">
      <Section eyebrow="resume" title="PDF coming soon.">
        <p className="max-w-xl text-base leading-relaxed text-muted">
          The downloadable resume isn&apos;t up yet. In the meantime, the{" "}
          <a href="/projects" className="text-accent hover:underline">
            projects
          </a>{" "}
          page has full case studies with real results, or reach out directly
          below.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Magnetic>
            <a
              href={`mailto:${site.email}`}
              data-cursor="link"
              className="inline-flex items-center gap-2 rounded-xl bg-accent-solid px-5 py-3 text-sm font-medium text-white"
            >
              <Mail size={16} /> Email me
            </a>
          </Magnetic>
          <Magnetic>
            <a
              href={site.links.linkedin}
              target="_blank"
              rel="noreferrer"
              data-cursor="link"
              className="glass inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-medium"
            >
              <Linkedin size={16} /> Connect on LinkedIn
            </a>
          </Magnetic>
        </div>
      </Section>
    </div>
  );
}
