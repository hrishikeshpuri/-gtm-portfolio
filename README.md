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

- Edit `lib/portfolio.ts` for your name, title, contact links, biography, SEO description, and hero copy.
- Replace the portrait at `public/images/profile.png`. If the new portrait has different dimensions or a different extension, update `profile.width`, `profile.height`, and `profile.src` in `lib/portfolio.ts` as needed. Without this file, the hero uses the interactive workflow.
- Put the CV you intend anyone to download at `public/documents/Hrishikesh-Puri-CV.pdf`. Confirm the PDF contains only information you want publicly accessible. The download control is omitted until the file exists. Add or replace these assets before the deployment build.

## Publish a project

Add or update technologies in `lib/technologies.ts`. Use a stable lowercase ID, an existing category ID, a short tooltip description, an official HTTPS product URL, and a numeric `displayOrder`. Store verified brand assets in `public/logos/` and record their official source in the logo table below. Use a sanitized, self-contained SVG or a transparent PNG/WebP. Keep `associatedProjects` empty until you can confirm the association. The section counts and category groups update automatically.

On a touch screen, tap a technology to read its description, then tap it again to open its website. Keyboard users can focus a tool to read its description, press Escape to close it, or press Enter to follow the link.

Add an entry to the `projects` array in `lib/projects.ts`. The `Project` type documents all fields. Use a unique lowercase, hyphenated slug and a `YYYY-MM-DD` publication date. Write the business problem, architecture, engineering decisions, and detailed case study. Keep metrics empty until verified, and include the context behind each figure you publish.

Store approved cover images and screenshots under `public/` and set root-relative paths and descriptive alt text. Add verified `technologyIds` from the catalog to show the existing logos and links automatically. Older entries can keep their plain-text `stack` labels. Set `loomUrl`, `githubUrl`, or `demoUrl` when you have a public video, repository, or demo. Empty sections stay hidden.

Set `status: "published"` when ready and redeploy. The project page, homepage card, navigation link, and sitemap entry then appear automatically. Drafts never receive public routes. Keep confidential source notes and draft images outside `public/`, whose contents are served directly.

<details>
<summary>Official technology logo sources</summary>

ICO files were converted to PNG, Apollo's original embedded PNG was extracted from its SVG, and SVGs were sanitized before being saved locally. The Codex product mark was extracted from page 22 of OpenAI's guide. Raster images were resized where appropriate.

| Technology | Official asset |
| --- | --- |
| Codex | [OpenAI product artwork](https://cdn.openai.com/pdf/5386d3f8-5342-4aae-a390-b9bff026a487/board-directors-guide-to-cybersecurity-in-the-age-of-ai.pdf#page=26) |
| Claude Code | [Anthropic's official Claude Code extension icon](https://anthropic.gallerycdn.vsassets.io/extensions/anthropic/claude-code/2.1.332/1795570450188/Microsoft.VisualStudio.Services.Icons.Default) |
| Clay | [Source](https://cdn.prod.website-files.com/61477f2c24a826836f969afe/6a3a92ab2ebcb50096cbd51a_dot-com_favicon_2026_512.png) |
| n8n | [Source](https://n8n.io/favicon.ico) |
| Make.com | [Source](https://cdn.prod.website-files.com/6a294495bc84130c6dd0c4fd/6a7b9441e295d2f297063147_favicon-32x32.png) |
| Bitscale | [Source](https://bitscale.ai/favicon.ico) |
| Apollo | [Source](https://www.apollo.io/icon.svg?icon.11df6mby0rn6l.svg) |
| Prospeo | [Source](https://prospeo.io/favicon/apple-touch-icon.png) |
| Wiza | [Source](https://cdn.prod.website-files.com/6883340bfc8ef2bdd680f851/688a2988a4fad24aeff16d79_webclip.png) |
| Icypeas | [Source](https://www.icypeas.com/apple-icon.png?apple-icon.289a0cb5.png) |
| AI Ark | [Official logo, mark isolated](https://files.readme.io/3777df5e3978954edab39b9edfd2c005e83d8e77c81af39865082fb22b217331-ai-ark.svg) |
| Blitz API | [Source](https://www.blitz-api.ai/webclip-180.png) |
| Airscale | [Source](https://airscale.io/assets/reference/accb3bd6470868b4.svg) |
| FullEnrich | [Source](https://fullenrich.com/_app/immutable/assets/favicon.qhQ-VE9A.svg) |
| BetterContact | [Source](https://bettercontact.rocks/assets/bettercontact-mark.png) |
| People Data Labs | [Source](https://www.peopledatalabs.com/images/logos/pdl-nav-mark.svg) |
| CompanyEnrich | [Source](https://companyenrich.com/companyenrich-solo-logo.svg) |
| Crustdata | [Official logo, mark isolated](https://mintcdn.com/crustdata/D_7b8rIJs3leJu3M/logo/crustdata-logo-full-black.png) |
| Exa | [Official logo, mark isolated](https://exa.ai/images/logo/exa-logo-blue.svg) |
| Tavily | [Source](https://www.tavily.com/icon.svg?icon.0v6b1ltlljvdd.svg) |
| Parallel | [Source](https://parallel.ai/icon.svg?icon.1d0de8d5.svg) |
| ZenRows | [Source](https://www.zenrows.com/_assets/favicon.svg?v=5) |
| Firecrawl | [Source](https://www.firecrawl.dev/brand/firecrawl-logo.png) |
| Apify | [Source](https://apify.com/icon0.svg?icon0.0z-sy_vfu_0k9.svg?dpl=561063707b) |
| Bright Data | [Source](https://brightdata.com/wp-content/themes/brightdata/assets/images/favicon.png) |
| TheirStack | [Source](https://theirstack.com/static/generated/apple-touch-icon.png) |
| BuiltWith | [Source](https://builtwith.com/img/apple-touch-icon.png) |
| Ocean.io | [Source](https://cdn.ocean.io/assets/images/favicon/favicon.svg) |
| Lemlist | [Source](https://www.lemlist.com/favicon.ico) |
| GetSales.io | [Source](https://getsales.io/wp-content/themes/getsales/assets/img/icon.svg) |
| Instantly | [Source](https://cdn.prod.website-files.com/63860c8c65e7bef4a1eeebeb/63f62e4d1df86f1bf7f133d5_cleaned_rounded.png) |
| Smartlead | [Source](https://cdn.prod.website-files.com/6204a703ff61516512c04f55/6a6af43a310b5f2fbb4b5083_512.png) |
| Pinecone | [Source](https://docs.pinecone.io/logo/Pinecone-Logomark-Black.svg) |
| Supabase | [Source](https://supabase.com/brand-assets/supabase-icon-green-transparent.svg) |

</details>
