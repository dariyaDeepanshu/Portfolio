"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Command } from "cmdk";
import { useTheme } from "next-themes";
import { Search } from "lucide-react";
import { nav, secondaryNav, site } from "@/data/site";
import { projects } from "@/data/projects";

const groupHeading =
  "[&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:py-2 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[11px] [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-widest [&_[cmdk-group-heading]]:text-muted";

const item =
  "cursor-pointer rounded-lg px-3 py-2.5 text-sm text-[rgb(var(--fg))] data-[selected=true]:bg-accent-solid data-[selected=true]:text-white";

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const { resolvedTheme, setTheme } = useTheme();

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    const toggle = () => setOpen((o) => !o);
    document.addEventListener("keydown", down);
    window.addEventListener("toggle-command-palette", toggle);
    return () => {
      document.removeEventListener("keydown", down);
      window.removeEventListener("toggle-command-palette", toggle);
    };
  }, []);

  const go = useCallback(
    (href: string) => {
      setOpen(false);
      router.push(href);
    },
    [router]
  );

  return (
    <Command.Dialog
      open={open}
      onOpenChange={setOpen}
      label="Command palette"
      overlayClassName="fixed inset-0 z-[75] bg-black/60 backdrop-blur-sm"
      className="glass fixed left-1/2 top-24 z-[80] w-[calc(100%-2rem)] max-w-xl -translate-x-1/2 overflow-hidden rounded-2xl !bg-[rgb(var(--card)/0.97)] shadow-2xl"
    >
      <div className="flex items-center gap-2 border-b border-line px-4 py-3">
        <Search size={16} className="shrink-0 text-muted" />
        <Command.Input
          placeholder="Jump to a page, project, or action…"
          className="w-full bg-transparent text-sm outline-none placeholder:text-muted"
        />
        <kbd className="hidden shrink-0 rounded border border-line px-1.5 py-0.5 font-mono text-[10px] text-muted sm:block">
          esc
        </kbd>
      </div>
      <Command.List className="max-h-[60vh] overflow-y-auto p-2">
        <Command.Empty className="px-3 py-6 text-center text-sm text-muted">
          No results.
        </Command.Empty>

        <Command.Group heading="Pages" className={groupHeading}>
          <Command.Item onSelect={() => go("/")} className={item}>
            Home
          </Command.Item>
          {nav.map((l) => (
            <Command.Item key={l.href} onSelect={() => go(l.href)} className={item}>
              {l.label}
            </Command.Item>
          ))}
          {secondaryNav.map((l) => (
            <Command.Item key={l.href} onSelect={() => go(l.href)} className={item}>
              {l.label}
            </Command.Item>
          ))}
        </Command.Group>

        <Command.Group heading="Projects" className={groupHeading}>
          {projects.map((p) => (
            <Command.Item
              key={p.slug}
              value={`${p.title} ${p.tags.join(" ")}`}
              onSelect={() => go(`/projects/${p.slug}`)}
              className={item}
            >
              {p.title}
            </Command.Item>
          ))}
        </Command.Group>

        <Command.Group heading="Actions" className={groupHeading}>
          <Command.Item
            onSelect={() => {
              setTheme(resolvedTheme === "dark" ? "light" : "dark");
              setOpen(false);
            }}
            className={item}
          >
            Toggle theme
          </Command.Item>
          <Command.Item
            onSelect={() => {
              navigator.clipboard.writeText(site.email);
              setOpen(false);
            }}
            className={item}
          >
            Copy email address
          </Command.Item>
          <Command.Item onSelect={() => window.open(site.links.github, "_blank")} className={item}>
            Open GitHub
          </Command.Item>
          <Command.Item onSelect={() => window.open(site.links.linkedin, "_blank")} className={item}>
            Open LinkedIn
          </Command.Item>
        </Command.Group>
      </Command.List>
    </Command.Dialog>
  );
}
