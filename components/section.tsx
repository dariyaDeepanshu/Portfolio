import type { ReactNode } from "react";
import { Reveal } from "./reveal";

export function Section({
  eyebrow,
  title,
  lead,
  children,
  className = "",
  bordered = false,
}: {
  eyebrow?: string;
  title?: string;
  lead?: string;
  children: ReactNode;
  className?: string;
  bordered?: boolean;
}) {
  return (
    <section
      className={`mx-auto max-w-page px-4 py-14 sm:px-6 sm:py-20 ${
        bordered ? "border-t border-line" : ""
      } ${className}`}
    >
      {(eyebrow || title || lead) && (
        <Reveal className="max-w-prose">
          {eyebrow && (
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
              {eyebrow}
            </p>
          )}
          {title && (
            <h2 className="mt-3 text-2xl font-semibold tracking-tightish sm:text-3xl">
              {title}
            </h2>
          )}
          {lead && <p className="mt-4 text-base leading-relaxed text-muted">{lead}</p>}
        </Reveal>
      )}
      <div className={eyebrow || title || lead ? "mt-10 sm:mt-14" : ""}>{children}</div>
    </section>
  );
}
