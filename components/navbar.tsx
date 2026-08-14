"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, Command } from "lucide-react";
import { ThemeToggle } from "./theme-toggle";
import { Magnetic } from "./magnetic";
import { site, nav } from "@/data/site";

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <nav className="glass mx-auto mt-4 flex w-[calc(100%-2rem)] max-w-page items-center justify-between rounded-2xl px-5 py-3">
        <Magnetic strength={0.3}>
          <Link
            href="/"
            data-cursor="link"
            className="font-mono text-sm tracking-tight"
            onClick={() => setOpen(false)}
          >
            <span className="text-accent">dd</span> / {site.name.split(" ")[0].toLowerCase()}
          </Link>
        </Magnetic>

        <div className="hidden items-center gap-1 md:flex">
          {nav.map((l) => {
            const active =
              pathname === l.href || pathname.startsWith(l.href + "/");
            return (
              <Link
                key={l.href}
                href={l.href}
                data-cursor="link"
                className={`rounded-lg px-3 py-1.5 text-sm transition-colors ${
                  active ? "text-accent" : "text-muted hover:text-[rgb(var(--fg))]"
                }`}
              >
                {l.label}
              </Link>
            );
          })}
          <button
            data-cursor="link"
            onClick={() => window.dispatchEvent(new Event("toggle-command-palette"))}
            aria-label="Open command palette"
            className="ml-2 flex items-center gap-1 rounded-lg border border-line px-2 py-1 font-mono text-[11px] text-muted transition-colors hover:text-[rgb(var(--fg))]"
          >
            <Command size={11} /> K
          </button>
          <div className="ml-1">
            <ThemeToggle />
          </div>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
            className="rounded-lg p-1.5 text-muted hover:text-[rgb(var(--fg))]"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="glass mx-auto mt-2 w-[calc(100%-2rem)] max-w-page rounded-2xl p-3 md:hidden">
          {nav.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className={`block rounded-lg px-3 py-2.5 text-sm ${
                pathname === l.href
                  ? "text-accent"
                  : "text-muted hover:text-[rgb(var(--fg))]"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
