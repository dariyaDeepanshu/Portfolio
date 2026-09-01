"use client";

import { useEffect, useState } from "react";

export type NavItem = { id: string; label: string };

/** Sticky in-page table of contents that highlights the section currently in view. */
export function CaseNav({ items }: { items: NavItem[] }) {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-20% 0px -70% 0px", threshold: 0 }
    );
    items.forEach((i) => {
      const el = document.getElementById(i.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [items]);

  return (
    <nav className="no-print sticky top-24 hidden lg:block">
      <p className="mb-3 font-mono text-xs uppercase tracking-widest text-faint">
        On this page
      </p>
      <ul className="space-y-1 border-l border-line">
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              className={`-ml-px block border-l-2 py-1.5 pl-4 text-sm transition-colors ${
                active === item.id
                  ? "border-[rgb(var(--accent))] font-medium text-accent"
                  : "border-transparent text-muted hover:text-[rgb(var(--fg))]"
              }`}
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
