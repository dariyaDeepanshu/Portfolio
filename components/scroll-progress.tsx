"use client";

import { motion, useScroll, useSpring } from "framer-motion";

/** Thin gradient bar across the top of the viewport, bound to page scroll progress. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 40,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden
      style={{ scaleX }}
      className="bg-accent-gradient fixed inset-x-0 top-0 z-[65] h-[2px] origin-left"
    />
  );
}
