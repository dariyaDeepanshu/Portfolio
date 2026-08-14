import type { Metadata } from "next";
import { Github, Linkedin, Mail, MapPin, GraduationCap } from "lucide-react";
import { Section } from "@/components/section";
import { TiltCard } from "@/components/tilt-card";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch about AI engineering, research, or collaboration.",
};

const channels = [
  {
    icon: Mail,
    label: "Email",
    value: site.email,
    href: `mailto:${site.email}`,
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "Connect on LinkedIn",
    href: site.links.linkedin,
  },
  {
    icon: Github,
    label: "GitHub",
    value: "Code and repositories",
    href: site.links.github,
  },
  ...(site.links.scholar
    ? [
        {
          icon: GraduationCap,
          label: "Google Scholar",
          value: "Research profile",
          href: site.links.scholar,
        },
      ]
    : []),
];

export default function ContactPage() {
  return (
    <div className="pt-16">
      <Section
        eyebrow="contact"
        title="Working on something in AI? Let's talk."
      >
        <div className="grid gap-4 sm:grid-cols-2">
          {channels.map(({ icon: Icon, label, value, href }) => (
            <TiltCard key={label}>
              <a
                href={href}
                target={href.startsWith("mailto:") ? undefined : "_blank"}
                rel="noreferrer"
                data-cursor="link"
                className="glass group flex items-center gap-4 rounded-2xl p-5 transition-shadow duration-300 hover:shadow-[0_16px_50px_-20px_rgb(var(--accent)/0.3)]"
              >
                <span className="rounded-xl border border-line p-3 text-muted transition-colors group-hover:border-transparent group-hover:bg-accent-solid group-hover:text-white">
                  <Icon size={18} />
                </span>
                <span>
                  <span className="block font-mono text-xs uppercase tracking-widest text-muted">
                    {label}
                  </span>
                  <span className="mt-0.5 block text-sm font-medium">
                    {value}
                  </span>
                </span>
              </a>
            </TiltCard>
          ))}
        </div>
        <p className="mt-8 inline-flex items-center gap-2 font-mono text-xs text-muted">
          <MapPin size={13} /> {site.location}
        </p>
      </Section>
    </div>
  );
}
