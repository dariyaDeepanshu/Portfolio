const USERNAME = "dariyaDeepanshu";

type GithubRepo = {
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  pushed_at: string;
  fork: boolean;
};

export type GithubStats = {
  followers: number;
  publicRepos: number;
  totalStars: number;
  topLanguages: { name: string; percent: number }[];
  recentRepos: {
    name: string;
    description: string | null;
    url: string;
    language: string | null;
    stars: number;
    pushedAt: string;
  }[];
};

/**
 * Live GitHub stats, fetched at build time and revalidated hourly. Returns
 * null on any failure (rate limit, network) so the calling section can
 * degrade to an empty state instead of failing the build.
 */
export async function getGithubStats(): Promise<GithubStats | null> {
  try {
    const [userRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${USERNAME}`, {
        next: { revalidate: 3600 },
        headers: { Accept: "application/vnd.github+json" },
      }),
      fetch(`https://api.github.com/users/${USERNAME}/repos?per_page=100&sort=pushed`, {
        next: { revalidate: 3600 },
        headers: { Accept: "application/vnd.github+json" },
      }),
    ]);

    if (!userRes.ok || !reposRes.ok) return null;

    const user = await userRes.json();
    const repos: GithubRepo[] = await reposRes.json();
    const owned = repos.filter((r) => !r.fork);

    const totalStars = owned.reduce((sum, r) => sum + (r.stargazers_count || 0), 0);

    const langCounts = new Map<string, number>();
    for (const r of owned) {
      if (!r.language) continue;
      langCounts.set(r.language, (langCounts.get(r.language) || 0) + 1);
    }
    const totalLangCount = Array.from(langCounts.values()).reduce((a, b) => a + b, 0) || 1;
    const topLanguages = Array.from(langCounts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([name, count]) => ({
        name,
        percent: Math.round((count / totalLangCount) * 100),
      }));

    const recentRepos = owned
      .filter((r) => r.name.toLowerCase() !== "portfolio")
      .sort((a, b) => new Date(b.pushed_at).getTime() - new Date(a.pushed_at).getTime())
      .slice(0, 6)
      .map((r) => ({
        name: r.name,
        description: r.description,
        url: r.html_url,
        language: r.language,
        stars: r.stargazers_count,
        pushedAt: r.pushed_at,
      }));

    return {
      followers: user.followers ?? 0,
      publicRepos: user.public_repos ?? owned.length,
      totalStars,
      topLanguages,
      recentRepos,
    };
  } catch {
    return null;
  }
}
