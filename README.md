# Hrishikesh Puri · GTM Engineering portfolio

This Next.js App Router portfolio uses local configuration and builds without a database, CMS, API key, or environment secret.

## Local development and validation

Use Node.js 22 LTS and run the following from the project directory. On Windows PowerShell, use `npm.cmd` and `npx.cmd` if execution policy blocks the PowerShell shims.

```sh
npm ci
npm run dev
```

Open the URL printed by Next.js. To validate a production build:

```sh
npm run lint
npm run build
npx tsc --noEmit
npm start
```

The production build generates the Next.js route types before the standalone TypeScript check runs.

## GitHub and Vercel

1. Create an empty repository on GitHub. In this project, run `git init -b main` if it has no Git repository yet. Review `git status --short --ignored`, stage the intended files, and review the staged file list with `git diff --cached --name-only` before committing. Keep private originals in `.private-assets/` and include only publication-ready assets explicitly intended for anonymous download.
2. Commit the source, connect the GitHub repository with `git remote add origin <your-repository-url>`, and run `git push -u origin main`.
3. Import the GitHub repository into Vercel. Leave the framework preset on Next.js, the root on this project, and the build/output settings on their defaults. Choose a supported Node.js version, such as 22.x.
4. In the Vercel project, set `NEXT_PUBLIC_SITE_URL` for the **Production** environment to the actual public HTTPS origin, then deploy or redeploy. If you deploy before you know the URL, copy the production URL from Vercel and set it before redeploying. The value must be a full absolute origin. For local configuration, copy `.env.example` to `.env.local` and set the same variable as needed.
5. Check the live homepage, `/robots.txt`, `/sitemap.xml`, and `/opengraph-image`. Without a configured origin, canonical URLs are omitted, the sitemap is empty, and robots rules disallow crawling.

## Update the portfolio

- Edit `lib/portfolio.ts` for your name, title, contact links, biography, SEO description, hero copy, and verified tool groups.
- Replace the portrait at `public/images/profile.png`. If the new portrait has different dimensions or a different extension, update `profile.width`, `profile.height`, and `profile.src` in `lib/portfolio.ts` as needed. Without this file, the hero uses the interactive workflow.
- Put the CV you intend anyone to download at `public/documents/Hrishikesh-Puri-CV.pdf`. Confirm the PDF contains only information you want publicly accessible. The download control is omitted until the file exists. Add or replace these assets before the deployment build.

## Publish a project

Add an entry to the `projects` array in `lib/projects.ts`. The `Project` type documents all fields. Use a unique lowercase, hyphenated slug and a `YYYY-MM-DD` publication date. Write the business problem, architecture, engineering decisions, and detailed case study. Keep metrics empty until verified, and include the context behind each figure you publish.

Store approved cover images and screenshots under `public/`, set root-relative paths and descriptive alt text, and fill the technology stack with tools actually used. Add a full public Loom share URL to `loomUrl` and optionally a repository URL to `githubUrl`. The page links to the video without embedding it.

Set `status: "published"` when ready and redeploy. The project page, homepage card, navigation link, and sitemap entry then appear automatically. Drafts never receive public routes. Keep confidential source notes and draft images outside `public/`, whose contents are served directly.
