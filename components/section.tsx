import type { ReactNode } from "react";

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
        <h2 className="font-display mt-4 max-w-3xl text-3xl font-semibold tracking-tight sm:text-5xl">
          {title}
        </h2>
      )}
      <div className="mt-10 sm:mt-14">{children}</div>
    </section>
  );
}
