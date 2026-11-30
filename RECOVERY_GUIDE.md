# Restore the portfolio

## On another computer

1. Install Git, Node.js 22 LTS with npm, and VS Code. Sign in with the GitHub account that can access the existing repository.
2. Clone the repository and install the exact dependency versions from its lockfile.

   ```sh
   git clone https://github.com/hrishikeshpuri/-gtm-portfolio.git gtm-portfolio
   cd gtm-portfolio
   git switch main
   npm ci
   npm run dev
   ```

3. Open the cloned folder in VS Code. Open the local URL printed by Next.js. Start a new Codex session in the repository root and use [AGENTS.md](AGENTS.md) for project instructions. Sign in to Codex separately on the new device.

If Windows PowerShell blocks the npm or npx script shim, use `npm.cmd` and `npx.cmd`.

## In GitHub Codespaces

1. Open the [existing repository](https://github.com/hrishikeshpuri/-gtm-portfolio) on GitHub, select the `main` branch, then choose **Code → Codespaces → Create codespace on main**. Open it in the browser or VS Code. [GitHub Codespaces setup](https://docs.github.com/en/codespaces/developing-in-a-codespace/creating-a-codespace-for-a-repository).
2. Check `node --version`. Use Node.js 22 if the codespace starts on another version. With `nvm` available, run `nvm install 22` and `nvm use 22`.
3. Run `npm ci` and `npm run dev`. Open the URL from the forwarded port notification or the **Ports** panel. Next.js normally uses port 3000. Keep the development port private. [GitHub port forwarding](https://docs.github.com/en/codespaces/developing-in-a-codespace/forwarding-ports-in-your-codespace).

## Check the restored copy

```sh
npm run lint
npm run build
npx tsc --noEmit
git status --short
```

The production build generates the Next.js types used by the standalone TypeScript check. Review the homepage, Capstone Projects and both case studies, Professional Experience, and Education & Beyond. Check that the portrait and CV load and that project thumbnails and logos appear.

Git tracks the source, components, build configuration, npm lockfile, published portrait and CV, production company and university logos, technology logos, project thumbnails, and content guides. The three original company logos are recoverable from their byte-identical copies under `public/logos/companies/`. The optional PDF case-study viewer is tracked. Neither project currently configures a public case-study PDF. To publish one later, follow [PROJECTS_GUIDE.md](PROJECTS_GUIDE.md) and commit the approved PDF with its content entry.

## Production and settings outside Git

| Item | Existing configuration |
| --- | --- |
| GitHub repository | [hrishikeshpuri/-gtm-portfolio](https://github.com/hrishikeshpuri/-gtm-portfolio) |
| Production branch | `main` |
| Vercel project | [gtm-portfolio](https://vercel.com/hrishikeshpuris-projects/gtm-portfolio) |
| Primary domain | [hrishikeshpuri.vercel.app](https://hrishikeshpuri.vercel.app) |
| Public Vercel environment value | `NEXT_PUBLIC_SITE_URL=https://hrishikeshpuri.vercel.app` |

A push to `main` triggers the existing Vercel integration. Verify that the deployment is Ready for the exact commit and that the primary domain resolves. Keep the legacy hostname attached so its permanent redirect works. A fresh clone can build with the default origin in `lib/site.ts` and needs no application credentials. For a local URL override, copy `.env.example` to `.env.local` and fill in the public origin.

- Save `.private-assets/` separately in encrypted storage if you need those originals. Keep credentials, Git authentication, SSH keys, and any future `.env.local` secrets in their respective secure stores.
- Vercel domain assignments, project settings, the GitHub integration, and account permissions live in Vercel. GitHub and Vercel account recovery and multifactor authentication should be recoverable independently of this computer.
- Loom hosts the video recordings. Git tracks the share links and local thumbnails. Keep access to the owner account and retain separate exports of recordings you need to recover.
- VS Code settings, extensions, Codex sign-in, and local session history may need to be restored separately. The repository carries the coding instructions and content guides.
- Recreate `node_modules/`, `.next/`, `next-env.d.ts`, and TypeScript build caches by installing dependencies and running the build.
