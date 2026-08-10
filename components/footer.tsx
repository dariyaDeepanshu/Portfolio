import { site } from "@/data/site";
import { Github, Linkedin, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-page flex-col items-start justify-between gap-6 px-4 py-12 sm:flex-row sm:items-center">
        <div>
          <p className="font-display text-lg font-semibold">{site.name}</p>
          <p className="mt-1 text-sm text-muted">Building AI systems.</p>
        </div>
        <div className="flex items-center gap-4">
          <a href={site.links.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="text-muted transition-colors hover:text-[rgb(var(--fg))]">
            <Github size={18} />
          </a>
          <a href={site.links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="text-muted transition-colors hover:text-[rgb(var(--fg))]">
            <Linkedin size={18} />
          </a>
          <a href={`mailto:${site.email}`} aria-label="Email" className="text-muted transition-colors hover:text-[rgb(var(--fg))]">
            <Mail size={18} />
          </a>
        </div>
        <p className="font-mono text-xs text-muted">© 2026</p>
      </div>
    </footer>
  );
}
