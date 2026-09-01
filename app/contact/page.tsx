import type { Metadata } from "next";
import { Github, Linkedin, Mail, MapPin, Twitter } from "lucide-react";
import { Section } from "@/components/section";
import { Reveal } from "@/components/reveal";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch about AI/ML engineering roles, internships, freelance work, or collaboration.",
};

const channels = [
  {
    icon: Mail,
    label: "Email",
    value: site.email,
    href: site.links.email,
    primary: true,
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "in/dariyadeepanshu",
    href: site.links.linkedin,
  },
  {
    icon: Github,
    label: "GitHub",
    value: "dariyaDeepanshu",
    href: site.links.github,
  },
  {
    icon: Twitter,
    label: "Twitter / X",
    value: "@dariyadeepanshu",
    href: site.links.twitter,
  },
];

export default function ContactPage() {
  return (
    <div className="pt-12">
      <Section
        eyebrow="Contact"
        title="Working on something in AI? Let's talk."
        lead={site.availability.text + "."}
      >
        <div className="grid gap-4 sm:grid-cols-2">
          {channels.map(({ icon: Icon, label, value, href, primary }, i) => (
            <Reveal key={label} delay={Math.min(i, 3) * 40}>
              <a
                href={href}
                target={href.startsWith("mailto:") ? undefined : "_blank"}
                rel="noreferrer"
                className={`group flex items-center gap-4 rounded-xl border bg-card p-5 transition-colors ${
                  primary
                    ? "border-[rgb(var(--accent)/0.4)]"
                    : "border-line hover:border-[rgb(var(--accent)/0.5)]"
                }`}
              >
                <span className="grid h-11 w-11 flex-none place-items-center rounded-lg border border-line text-muted transition-colors group-hover:border-transparent group-hover:bg-accent-solid group-hover:text-accent-fg">
                  <Icon size={18} />
                </span>
                <span className="min-w-0">
                  <span className="block font-mono text-xs uppercase tracking-widest text-faint">
                    {label}
                  </span>
                  <span className="mt-0.5 block truncate text-sm font-medium">
                    {value}
                  </span>
                </span>
              </a>
            </Reveal>
          ))}
        </div>

        <p className="mt-8 inline-flex items-center gap-2 font-mono text-xs text-muted">
          <MapPin size={13} /> {site.location}
        </p>
      </Section>
    </div>
  );
}
