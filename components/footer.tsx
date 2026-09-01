import Link from "next/link";
import { Github, Linkedin, Mail, Twitter } from "lucide-react";
import { site } from "@/data/site";

const nav = [
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/skills", label: "Skills" },
  { href: "/resume", label: "Resume" },
  { href: "/contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="no-print border-t border-line bg-subtle">
      <div className="mx-auto max-w-page px-4 py-14 sm:px-6">
        <div className="flex flex-col gap-10 sm:flex-row sm:items-start sm:justify-between">
          <div className="max-w-sm">
            <p className="text-base font-semibold">{site.name}</p>
            <p className="mt-2 text-sm text-muted">{site.tagline}</p>
            {site.availability.open && (
              <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-line px-3 py-1 text-xs text-muted">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                Available for work
              </p>
            )}
          </div>

          <div className="flex gap-12">
            <nav className="flex flex-col gap-2">
              <p className="mb-1 font-mono text-xs uppercase tracking-widest text-faint">
                Site
              </p>
              {nav.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="text-sm text-muted transition-colors hover:text-[rgb(var(--fg))]"
                >
                  {l.label}
                </Link>
              ))}
            </nav>
            <div className="flex flex-col gap-2">
              <p className="mb-1 font-mono text-xs uppercase tracking-widest text-faint">
                Elsewhere
              </p>
              <a href={site.links.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-[rgb(var(--fg))]">
                <Github size={15} /> GitHub
              </a>
              <a href={site.links.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-[rgb(var(--fg))]">
                <Linkedin size={15} /> LinkedIn
              </a>
              <a href={site.links.twitter} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-[rgb(var(--fg))]">
                <Twitter size={15} /> Twitter
              </a>
              <a href={site.links.email} className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-[rgb(var(--fg))]">
                <Mail size={15} /> Email
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-line pt-6 text-xs text-faint sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}. Built with Next.js &amp; Tailwind CSS.
          </p>
          <p className="font-mono">{site.location}</p>
        </div>
      </div>
    </footer>
  );
}
