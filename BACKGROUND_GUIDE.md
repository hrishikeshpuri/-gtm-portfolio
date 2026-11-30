# Updating Professional Experience and Education & Beyond

Edit the data files in your code editor, save, and review the changes on localhost. The page layouts read directly from these files.

## Professional Experience

Open `lib/experience.ts`. Each object in the `experiences` array represents one role.

1. To add an employer, copy an existing object and give it a unique `id` such as `example-company`. Update `company`, `role`, `location`, and `country`. Use the same country spelling across entries so the overview counts correctly.
2. Enter dates as `YYYY-MM`, for example `"2025-12"`. Use `employmentStatus: "ended"` with a confirmed `endDate`, `"current"` for a confirmed ongoing role, or `"unconfirmed"` with the end date omitted when it is unknown.
3. Edit `role` for the professional title and `employmentType` or `domain` for the context. Update `summary` for the visible overview and `contributionHighlights` for the expandable detail.
4. Add figures under `achievements` using a numeric `value`, a `label`, and an optional `suffix` of `"+"` or `"%"`. Explain the scope and source in `achievementScope`, especially for metrics that apply to a particular workflow.
5. Use `technologyIds` for known tool keys in `lib/technologies.ts` and `expertiseTags` for text labels. Put any additional tools in `experienceTechnologies` to keep them independent of the homepage matrix.
6. To reorder cards, edit `displayOrder`. The lowest number appears first. Keep the newest roles at the top for reverse chronology.

## Education & Beyond

Open `lib/education.ts`.

- To add a qualification, copy an entry in `qualifications` and update its unique ID, institution, degree, academic domain, location, dates, icon, and `displayOrder`. Add `specialization` and `gpa` when confirmed. Enter the GPA as awarded.
- Set `academicStatus` to `"unconfirmed"` when enrollment or completion is unknown, `"enrolled"` when current enrollment is confirmed, or `"completed"` with an `endDate` for a confirmed completed program. Update `displayOrder` to move a university card.
- To add a confirmed college project, insert an object into `collegeProjects` with a unique `id`, `title`, and `icon` of `"workflow"`, `"database"`, or `"mechanical"`. Use `engineeringProjects` for general engineering projects. An optional `date` uses `YYYY-MM`.
- To update language proficiency, change the `level` in `languages` to a confirmed CEFR level from A1, A2, B1, B2, C1, and C2. The written label and ring update together.
- To add a confirmed hobby, insert a `name`, an `icon`, and an optional `description` into `hobbies`. Icon keys are `travel`, `photography`, `music`, `reading`, `fitness`, `gaming`, `football`, and `cooking`.

College Projects and Beyond Engineering appear automatically after their first entry is added.

## Company and university logos

Save a verified logo to `public/logos/companies/` or `public/logos/universities/`. Use a lowercase filename with hyphens, then set `logoPath` to its public URL, for example `"/logos/companies/example-company.png"`. Preserve the logo’s proportions and transparency. A building or graduation-cap icon appears if the file is absent.

The three supplied originals were copied byte-for-byte. Additional marks came from [Acceligize](https://acceligize.com/contact-us/), [BSBI](https://www.berlinsbi.com/), and [NIT Arunachal Pradesh](https://www.nitap.ac.in/institute/thelogo/). The workflow uses the existing Clay mark, the [Zapier press kit](https://zapier.com/press), and the [Airtable site icon](https://www.airtable.com/). Language flags are from [Flagcdn](https://flagcdn.com/).

## Preview and publish

1. Run `npm run dev` from the repository root. On Windows, use `npm.cmd run dev` if PowerShell blocks the npm script shim.
2. Open `http://localhost:3000/experience` and `http://localhost:3000/education`, or use the port shown in the terminal. Review the copy and test the mobile menu, card disclosures, and logo loading.
3. Run `npm run lint`, `npx tsc --noEmit`, and `npm run build`. On Windows, use `npm.cmd` and `npx.cmd` if needed.
4. Once the changes are approved, commit the intended files and push through the repository’s existing GitHub workflow. Confirm the Vercel deployment, then check [Professional Experience](https://hrishikeshpuri.vercel.app/experience) and [Education & Beyond](https://hrishikeshpuri.vercel.app/education) on the primary production domain.
