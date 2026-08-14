"use client";

import dynamic from "next/dynamic";

// `ssr: false` requires a Client Component boundary in Next 15 App Router,
// so this thin wrapper exists purely to host the dynamic import.
const HeroScene = dynamic(() => import("@/components/hero-scene").then((m) => m.HeroScene), {
  ssr: false,
});

export function HeroSceneLoader() {
  return <HeroScene />;
}
