import { Github, Star, Code2, Users } from "lucide-react";
import { getGithubStats } from "@/lib/github";
import { site } from "@/data/site";
import { Reveal } from "@/components/reveal";
import { TiltCard } from "@/components/tilt-card";

function timeAgo(iso: string) {
  const days = Math.floor((Date.now() - new Date(iso).getTime()) / 86_400_000);
  if (days < 1) return "today";
  if (days === 1) return "yesterday";
  if (days < 30) return `${days}d ago`;
  const months = Math.floor(days / 30);
  if (months < 12) return `${months}mo ago`;
  return `${Math.floor(months / 12)}y ago`;
}

export async function GithubActivity() {
  const stats = await getGithubStats();
  const username = site.links.github.split("/").filter(Boolean).pop() ?? "";

  if (!stats) {
    return (
      <Reveal className="glass rounded-2xl p-8 text-center">
        <p className="text-sm text-muted">
          Live GitHub stats are temporarily unavailable.{" "}
          <a href={site.links.github} target="_blank" rel="noreferrer" className="text-accent hover:underline">
            View the profile directly →
          </a>
        </p>
      </Reveal>
    );
  }

  const statRow = [
    { icon: Github, value: stats.publicRepos, label: "Public repos" },
    { icon: Star, value: stats.totalStars, label: "Stars earned" },
    { icon: Users, value: stats.followers, label: "Followers" },
  ];

  return (
    <div className="space-y-10">
      <div className="grid grid-cols-3 gap-4 sm:gap-6">
        {statRow.map(({ icon: Icon, value, label }, i) => (
          <Reveal key={label} delay={i * 70}>
            <div className="glass rounded-2xl p-5 text-center sm:p-6">
              <Icon size={18} className="mx-auto text-accent" />
              <p className="font-display mt-3 text-2xl font-semibold tabular-nums sm:text-3xl">
                {value}
              </p>
              <p className="mt-1 font-mono text-[11px] uppercase tracking-widest text-muted">
                {label}
              </p>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal delay={120}>
        <div className="glass overflow-hidden rounded-2xl p-5 sm:p-6">
          <p className="font-mono text-xs uppercase tracking-widest text-muted">
            Contribution activity
          </p>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`https://ghchart.rshah.org/2563EB/${username}`}
            alt={`${site.name}'s GitHub contribution graph`}
            className="mt-4 w-full dark:invert dark:hue-rotate-180"
            loading="lazy"
          />
        </div>
      </Reveal>

      {stats.recentRepos.length > 0 && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {stats.recentRepos.map((repo, i) => (
            <Reveal key={repo.name} delay={i * 60}>
              <TiltCard>
                <a
                  href={repo.url}
                  target="_blank"
                  rel="noreferrer"
                  data-cursor="link"
                  className="glass block h-full rounded-2xl p-5 transition-shadow duration-300 hover:shadow-[0_16px_50px_-20px_rgb(var(--accent)/0.3)]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="truncate font-mono text-sm font-medium">{repo.name}</p>
                    {repo.stars > 0 && (
                      <span className="flex shrink-0 items-center gap-1 font-mono text-xs text-muted">
                        <Star size={12} /> {repo.stars}
                      </span>
                    )}
                  </div>
                  <p className="mt-2 line-clamp-2 text-xs text-muted">
                    {repo.description ?? "No description provided."}
                  </p>
                  <div className="mt-4 flex items-center justify-between font-mono text-[11px] text-muted">
                    <span className="flex items-center gap-1">
                      <Code2 size={11} /> {repo.language ?? "—"}
                    </span>
                    <span>{timeAgo(repo.pushedAt)}</span>
                  </div>
                </a>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      )}
    </div>
  );
}
