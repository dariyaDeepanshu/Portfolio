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

## Content status

All real: contact links, and 5 project case studies (`data/projects.ts`) pulled from the actual
GitHub repos (DriftModel, Action Recognition, AskWarehouse, FilingsIQ, Dialect-Robust NLP), with
real benchmark numbers cited from each repo's README/results files. Favicon (`app/icon.svg`) and
OG image (`app/opengraph-image.tsx`) are generated, no external assets.

Still open: `public/resume.pdf` isn't added yet — `/resume` shows a graceful "coming soon" state
with email/LinkedIn links instead of a broken embed. Drop a PDF in `public/resume.pdf` and revert
`app/resume/page.tsx` to embed it (see git history) once ready.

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
