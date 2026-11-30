<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Portfolio

The production origin is [https://hrishikeshpuri.vercel.app](https://hrishikeshpuri.vercel.app). The existing GitHub repository is `hrishikeshpuri/-gtm-portfolio` and the connected Vercel project is `gtm-portfolio`. Vercel builds production from `main`.

## Repository structure

- `app/` contains the Next.js App Router homepage, projects and case studies, experience, education, and metadata routes.
- `components/` contains shared navigation, branding, contact components, timeline and education UI, the interactive Technology Matrix, the Orbital GTM Engine, and project media.
- `lib/` contains typed content and the shared URL helpers in `lib/site.ts`.
- `public/` contains assets intended for public access. Keep private source files outside it.

## Design system

Use the existing Rose & Cream tokens and shared components. The base background is `#FFF9F5`, panels use `#FFFFFF`, soft accents use `#F5DFDF`, the primary accent is `#A04D5B`, and primary text is `#292329`. Preserve the Intelligence Network mark, Geist typography, responsive layouts, keyboard access, and reduced-motion support.

## Content and SEO

- Update homepage identity, biography, links, and SEO copy in `lib/portfolio.ts`. The homepage also owns the Core Expertise copy.
- Maintain projects and media through `lib/projects.ts`, the registry in `lib/technologies.ts`, and [PROJECTS_GUIDE.md](PROJECTS_GUIDE.md). The homepage matrix uses its own technology list within the registry.
- Maintain verified roles and qualifications in `lib/experience.ts` and `lib/education.ts`. See [BACKGROUND_GUIDE.md](BACKGROUND_GUIDE.md) for dates, statuses, logos, and optional sections.
- Generate public URLs with `absoluteUrl()` from `lib/site.ts`. Keep the fallback origin and Vercel Production's `NEXT_PUBLIC_SITE_URL` aligned. List variable names with empty values in `.env.example`. Canonical links, social metadata, JSON-LD, sitemap, and robots use this shared origin.
- Use the primary production domain in new links. Keep the legacy hostname attached to the existing Vercel project so the permanent redirect in `next.config.ts` can preserve paths and query parameters.

## Validation and deployment

1. Run `npm run dev` for local review.
2. Run `npm run lint`, `npm run build`, and `npx tsc --noEmit`. Use the `.cmd` shims on Windows if PowerShell blocks npm or npx.
3. Review `git status` and the staged diff, then commit and push approved changes to the existing repository. A push to `main` triggers the connected Vercel production build.
4. Verify that Vercel marks the exact commit Ready. Check the homepage, Projects, Experience, Education, and discovery endpoints on the production origin.

Use [RECOVERY_GUIDE.md](RECOVERY_GUIDE.md) for a fresh clone, Codespaces setup, and the inventory of assets and settings stored outside Git.
