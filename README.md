# Deepanshu Dariya — AI / ML Engineer portfolio

A classic, recruiter-friendly portfolio: clean layout, restrained motion, and
detailed engineering case studies. Built with Next.js 15 (App Router),
TypeScript, and Tailwind CSS.

## What's here

- **Home** — hero, headline stats, featured work, trajectory, toolkit preview, hiring CTA
- **Projects** — filterable index of 10 projects, each with a full case study at `/projects/[slug]`
- **Case studies** — reading-progress bar, sticky in-page table of contents with
  active-section tracking, "key numbers" metric grid, grouped tech stack, and a
  Problem → Approach → Architecture → Results → Takeaways narrative
- **About** — bio, education (India B.Tech + UK MSc), working principles
- **Skills** — grouped by what the tools do
- **Résumé** — on-page, print-optimised résumé (`Print → Save as PDF`) plus a PDF download
- **Contact** — direct channels
- Light/dark theme (system-aware, remembered), fully responsive, keyboard
  accessible, `prefers-reduced-motion` respected
- SEO: per-page metadata, Open Graph tags + generated OG image, generated favicon,
  JSON-LD `Person` schema, `sitemap.xml`, `robots.txt`

## Effects — kept light on purpose

- The old canvas/neural-network hero and typing animation were removed.
- Scroll reveal is a single `IntersectionObserver` per element, disconnected
  after firing, triggering ~300px early so the fade completes off-screen (no
  flash on fast scroll). Fully disabled under `prefers-reduced-motion`.
- The reading-progress bar uses one passive, `requestAnimationFrame`-throttled
  scroll listener.

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm run start
```

## Editing content

All content lives in `data/` — you should never need to touch a component:

| File | What it holds |
|---|---|
| `data/site.ts` | Name, role, links, availability, stats, education, trajectory |
| `data/projects.ts` | Every project + its full case study (metrics, stack, sections) |
| `data/skills.ts` | Skill groups and working principles |

### Before deploying — checklist

1. **`data/site.ts`** — set `url` to your real domain (used by Open Graph, the OG
   image, canonical URLs, and the sitemap). Double-check `email` and `links`.
2. **`public/Deepanshu_Dariya_Resume.pdf`** — the résumé PDF. The `/resume` route
   redirects here, and every *Download résumé* link points at it via
   `site.links.resume`. Swap the file (keep the name, or update `site.links.resume`).
3. Review the numbers in `stats` and every project's `metrics` — they should match
   what your GitHub READMEs actually claim.
4. Add real `period` dates to `education` if you want exact years shown.

## Deploy to Vercel

1. Push to a GitHub repo.
2. vercel.com → **Add New → Project** → import the repo → **Deploy** (Next.js is auto-detected).
3. Add your custom domain, then update `url` in `data/site.ts` and redeploy.

## Structure

```
app/                pages (App Router) + icon.tsx + opengraph-image.tsx
  projects/[slug]/   dynamic case-study pages
components/          navbar, footer, section, reveal, reading-progress,
                    case-nav, project-card/-filter, stat-counter, theme-toggle
data/               all content
lib/                small helpers (slugify)
public/             Deepanshu_Dariya_Resume.pdf, images
```
