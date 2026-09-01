"use client";

import { createElement, useEffect, useRef, type ReactNode } from "react";

/**
 * Fades content up ~10px as it enters the viewport, once.
 * Cheap: one IntersectionObserver per element, disconnected after firing.
 * Fully disabled under prefers-reduced-motion (see globals.css).
 */
export function Reveal({
  children,
  className = "",
  delay = 0,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "li" | "section" | "article";
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // Reveal anything already within ~one viewport of the fold at mount.
    if (el.getBoundingClientRect().top < window.innerHeight * 1.4) {
      el.classList.add("is-visible");
      return;
    }
    const observer = new IntersectionObserver(
      ([entry], obs) => {
        // Fires ~300px early (rootMargin) so the fade finishes before it's on screen,
        // and also covers the case where it was scrolled past before firing.
        if (entry.isIntersecting || entry.boundingClientRect.top < 0) {
          el.classList.add("is-visible");
          obs.disconnect();
        }
      },
      { rootMargin: "300px 0px 300px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return createElement(
    as,
    {
      ref,
      className: `reveal ${className}`,
      style: delay ? { transitionDelay: `${delay}ms` } : undefined,
    },
    children
  );
}
