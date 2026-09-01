"use client";

import { Printer } from "lucide-react";

export function PrintButton() {
  return (
    <button
      onClick={() => window.print()}
      className="inline-flex items-center gap-2 rounded-lg border border-line bg-card px-4 py-2.5 text-sm font-medium transition-colors hover:border-[rgb(var(--accent)/0.5)]"
    >
      <Printer size={15} /> Print / Save as PDF
    </button>
  );
}
