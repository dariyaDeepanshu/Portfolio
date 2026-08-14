import type { Metadata } from "next";
import { Award, BookOpen } from "lucide-react";
import { Section } from "@/components/section";
import { Reveal } from "@/components/reveal";
import { EmptyState } from "@/components/empty-state";
import { certifications, publications } from "@/data/credentials";

export const metadata: Metadata = {
  title: "Credentials",
  description: "Certifications and publications.",
};

export default function CredentialsPage() {
  return (
    <div className="pt-16">
      <Section eyebrow="certifications" title="Credentials.">
        {certifications.length === 0 ? (
          <Reveal>
            <EmptyState
              icon={Award}
              title="Nothing to show yet"
              description="Certifications will be listed here as they're earned."
            />
          </Reveal>
        ) : (
          <ul className="grid gap-4 sm:grid-cols-2">
            {certifications.map((c) => (
              <li key={c.title} className="glass rounded-2xl p-5">
                <p className="font-medium">{c.title}</p>
                <p className="mt-1 text-sm text-muted">
                  {c.issuer} · {c.date}
                </p>
              </li>
            ))}
          </ul>
        )}
      </Section>

      <Section eyebrow="publications" title="Publications & talks.">
        {publications.length === 0 ? (
          <Reveal>
            <EmptyState
              icon={BookOpen}
              title="Nothing published yet"
              description="Papers and talks will be listed here if and when they happen."
            />
          </Reveal>
        ) : (
          <ul className="grid gap-4 sm:grid-cols-2">
            {publications.map((p) => (
              <li key={p.title} className="glass rounded-2xl p-5">
                <p className="font-medium">{p.title}</p>
                <p className="mt-1 text-sm text-muted">
                  {p.venue} · {p.date}
                </p>
              </li>
            ))}
          </ul>
        )}
      </Section>
    </div>
  );
}
