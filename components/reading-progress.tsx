"use client";

import { useEffect, useRef } from "react";

/** Thin progress bar pinned under the navbar. One passive scroll listener, rAF-throttled. */
export function ReadingProgress() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let ticking = false;
    const update = () => {
      ticking = false;
      const el = document.documentElement;
      const max = el.scrollHeight - el.clientHeight;
      const ratio = max > 0 ? Math.min(el.scrollTop / max, 1) : 0;
      barRef.current?.style.setProperty("--progress", String(ratio));
    };
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div
      aria-hidden
      className="no-print fixed inset-x-0 top-0 z-[60] h-0.5 bg-transparent"
    >
      <div ref={barRef} className="progress-bar h-full w-full bg-accent-solid" />
    </div>
  );
}
