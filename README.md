# Deepanshu Dariya — AI Engineer Portfolio

A minimal, near-monochrome portfolio with a blue accent, glassmorphism, huge typography, and a subtle interactive neural-network hero. Built with Next.js 15 (App Router), TypeScript, and Tailwind CSS.

## Phase 1 — included and working

- Full-screen hero with typing animation and interactive neural-network canvas
- Home (journey timeline, animated stat counters, featured projects)
- About, Skills (interactive cards), Projects, Resume (embedded PDF viewer), Contact
- **Individual project case-study pages** at `/projects/[slug]` (a Phase 2 item, already done — driven entirely by `data/projects.ts`)
- Dark mode: system-aware, remembered, smooth transition (`next-themes`)
- Fully responsive, keyboard accessible, `prefers-reduced-motion` respected
- SEO: per-page metadata, Open Graph tags, `sitemap.xml`, `robots.txt`

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Before you deploy — 5-minute checklist

1. **`data/site.ts`** — replace every `TODO`: email, GitHub, LinkedIn, Scholar, and `url` (your final domain — Open Graph and the sitemap use it).
2. **`data/projects.ts`** — replace the placeholder GitHub links with real repo URLs, and edit the case-study text to match your actual results.
3. **`public/resume.pdf`** — drop your resume PDF here (the Resume page embeds it).
4. Adjust the numbers in `stats` and the `journey` timeline in `data/site.ts` if needed.

All content lives in `data/` — you should never need to touch a component to update the site.

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. Go to vercel.com → **Add New → Project** → import the repo.
3. Vercel auto-detects Next.js. Click **Deploy**. Done.
4. Add your custom domain under Project → Settings → Domains, then update `url` in `data/site.ts` and redeploy.

## Roadmap (Phases 2–4)

| Phase | Item | How to add it here |
|---|---|---|
| 2 | Research / Experience / Certifications / Publications pages | Copy the pattern of `app/about/page.tsx` + a new file in `data/` |
| 2 | Blog with MDX | `npm i @next/mdx`, add `app/blog/`, put posts in `content/blog/` |
| 3 | Framer Motion | `npm i framer-motion`, swap `components/reveal.tsx` internals for `motion.div` — the API of `<Reveal>` stays the same so no page changes |
| 3 | Search | Client-side index over `data/*` first; Pagefind or Algolia later |
| 3 | Analytics | `npm i @vercel/analytics` or add the Plausible script in `app/layout.tsx` |
| 3 | GitHub Actions | CI that runs `npm run build` on pull requests |
| 4 | Contact form | Resend + a route handler at `app/api/contact/route.ts` |
| 4 | RAG chatbot + live AI demos | Separate FastAPI service (LangChain + FAISS over your `data/` and blog content), deployed on Render/Railway/HF Spaces; the Next.js app calls it from a chat widget |
| 4 | Lighthouse 95+ | Already close: static pages, system fonts fallback, no heavy JS. Audit after adding images (`next/image` everywhere) |

## Structure

```
app/            pages (App Router)
  projects/[slug]/   dynamic case-study pages
components/     navbar, footer, neural canvas, typing text, counters, cards
data/           ALL content: site info, projects, skills, journey, stats
public/         resume.pdf, images, favicon
```
