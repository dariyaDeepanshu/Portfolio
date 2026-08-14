import Link from "next/link";
import { Github, Linkedin, Mail } from "lucide-react";
import { site, nav, secondaryNav } from "@/data/site";

export function Footer() {
  return (
    <footer className="relative border-t border-line">
      <div className="mx-auto grid max-w-page gap-10 px-4 py-16 sm:grid-cols-3">
        <div>
          <p className="font-display text-lg font-semibold">{site.name}</p>
          <p className="mt-1 text-sm text-muted">Building AI systems.</p>
          <div className="mt-5 flex items-center gap-4">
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
        </div>

        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-muted">Pages</p>
          <ul className="mt-4 space-y-2.5 text-sm">
            {nav.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-muted transition-colors hover:text-[rgb(var(--fg))]">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-muted">More</p>
          <ul className="mt-4 space-y-2.5 text-sm">
            {secondaryNav.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-muted transition-colors hover:text-[rgb(var(--fg))]">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="mx-auto flex max-w-page items-center justify-between px-4 pb-8 font-mono text-xs text-muted">
        <p>© 2026</p>
        <p>{site.location}</p>
      </div>
    </footer>
  );
}
