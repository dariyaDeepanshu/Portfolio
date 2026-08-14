import type { ReactNode } from "react";
import { KineticText } from "@/components/kinetic-text";

export function Section({
  eyebrow,
  title,
  children,
  className = "",
}: {
  eyebrow: string;
  title?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={`mx-auto max-w-page px-4 py-20 sm:py-28 ${className}`}>
      <p className="font-mono text-xs uppercase tracking-[0.25em] text-accent">
        {eyebrow}
      </p>
      {title && (
        <h2 className="font-display mt-4 max-w-3xl text-[clamp(1.9rem,5vw,3.25rem)] font-semibold leading-[1.08] tracking-tight text-balance">
          <KineticText text={title} />
        </h2>
      )}
      <div className="mt-10 sm:mt-14">{children}</div>
    </section>
  );
}
