# GAUTAM.DEV

Gautam Malaviya’s developer portfolio. It uses the Next.js App Router and exports to static HTML, CSS and JavaScript. The portfolio content lives in [`src/data`](src/data).

## Local development

Use Node.js 22 or newer.

```sh
npm ci
npm run dev
```

Open `http://localhost:3000/portfolio` or `http://192.168.10.27:3000/portfolio` from the same local network. In development, page requests redirect to `/portfolio` and asset URLs are served directly. If your LAN address changes, set `PORTFOLIO_DEV_ORIGINS` in `.env.local` to the new IP or hostname and restart the dev server.

Run the production checks and preview with:

```sh
npm run lint
npm run typecheck
npm run build
npm run preview
```

The static preview uses `http://127.0.0.1:4173/Portfolio/`.

## Content updates

- Edit [`profile.ts`](src/data/profile.ts) to update branding, contact links, employment and CV availability. Set `cv` to a path such as `/documents/gautam-malaviya-cv.pdf` after adding the updated PDF under `public/documents/`. The download actions appear automatically and currently use `/documents/Gautam-Malaviya-Resume.pdf`.
- Edit [`skills.ts`](src/data/skills.ts) to update the Toolbox’s Professional work and Hands-on exploration groups.
- Add confirmed employer and employment dates to the profile when available. Update capability and challenge descriptions in [`work.ts`](src/data/work.ts).

## GitHub Pages

The build defaults to the existing GitHub Pages address, `https://gautampatel917.github.io/Portfolio/`, and exports to `out/` with the `/Portfolio` base path. The live deployment points to `main`. The public source tree currently contains the old static site at its root.

For a future deployment, run `npm ci` and `npm run build`. Publish the contents of `out/` as the Pages artifact root, including `.nojekyll`, `_next/`, and `illustrations/`. If moving to a GitHub Actions source workflow, configure Settings → Pages → Source → GitHub Actions, then use GitHub’s Pages artifact upload and deploy actions with `out/` as the upload path. The live configuration was left in place.

For Vercel or other root-level hosting, set `PORTFOLIO_BASE_PATH` to an empty string and set `PORTFOLIO_SITE_URL` to the final public origin before building. Serve the contents of `out/`. For a different subdirectory, include that subdirectory in both settings. Rebuild when either setting changes.
