# Projects guide

The listing and detail pages use [lib/projects.ts](lib/projects.ts). Each entry has a unique public slug and project number. Set its display order, category, card description, overview, capabilities and SEO copy. Add featured technology IDs for the card and group the complete stack under `technologyCategories`.

Use `draft` for work in progress. Setting `status` to `published` includes the project on the listing, generates its detail route and adds it to the sitemap.

Share published projects as `https://hrishikeshpuri.vercel.app/projects/<slug>`. Project pages derive their canonical and social URLs from `lib/site.ts`.

## Video and technology assets

Set `loomUrl` to the canonical Loom share URL. The viewer derives the embed URL from its video ID. Enable public viewing and embedding in Loom, then verify playback against the site. Retrieve the thumbnail from Loom oEmbed and save an optimized 16:9 WebP at `public/projects/<slug>/thumbnail.webp`. Set `thumbnail` to `/projects/<slug>/thumbnail.webp`. A neutral video frame appears when the thumbnail file is unavailable.

Reuse technology IDs from [lib/technologies.ts](lib/technologies.ts). Add project-only entries to `projectTechnologies`. Store verified marks in `public/logos` and omit `logoPath` when an official asset is unavailable. The homepage renders its existing `technologies` array.

| Project logo | Official source |
| --- | --- |
| OpenAI API | [OpenAI icon](https://openai.com/favicon.svg) |
| Python | [Python icon](https://www.python.org/static/favicon.ico) |
| Pandas | [Pandas mark](https://pandas.pydata.org/static/img/pandas_mark.svg) |
| SQLite | [SQLite logo](https://www.sqlite.org/images/sqlite370_banner.svg) |
| Streamlit | [Streamlit mark](https://streamlit.io/images/brand/streamlit-mark-color.svg) |
| Plotly | [Plotly icon](https://plotly.com/favicon.ico) |
| Skrapp.io | [Skrapp icon](https://resources.skrapp.io/brand/favicon.ico/favicon-32x32.png) |
| Google Sheets | [Google Sheets icon](https://ssl.gstatic.com/docs/spreadsheets/favicon3.ico) |

## Add a case study

1. Save the final PDF as `public/projects/<slug>/case-study.pdf`.
2. Set `caseStudyPdf` to `/projects/<slug>/case-study.pdf` and optionally set `caseStudyTitle`.
3. Open the project page and check the carousel directly below the video. Verify page count, arrows, swipe, keyboard navigation, zoom, fullscreen and download.

The viewer is included only when the configured file exists. Current project slugs are `clay-outbound-engine` and `item-revenue-engine`.

Run `npm run lint`, `npm exec tsc -- --noEmit` and `npm run build` before publishing.
