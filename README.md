# Fauzi Portfolio — Sketch Redesign

Static, bilingual portfolio inspired by the supplied LinkedIn carousel: warm paper, bold type, handwritten annotations, an original hero illustration, and nine distinct explanatory project covers.

## Run

Requires Node.js 20 or newer. No npm dependency installation is needed.

```sh
npm run check
npm run dev
```

Open `http://127.0.0.1:4173`. The site defaults to English. The EN/ID switch preserves the equivalent route and remembers the choice when browser storage is available.

## Build and deploy

```sh
npm run check
npm run build
```

The `dist/` directory is ready for static hosting. For Netlify, use build command `npm run build` and publish directory `dist`, or upload the contents of the included `dist/` folder to Netlify's manual deploy flow. This delivery does not replace the existing live Netlify deployment.

The canonical URL is `https://mkfauz.netlify.app`, taken from the supplied current CV. Change `siteUrl` in `src/data/site.json` if using another domain.

## Update content

- `src/data/site.json`: profile, proof points, experience, earlier projects, education-related copy, and credentials.
- `src/data/projects.json`: project metadata, bilingual introductions, outcomes, statuses, alt text, and captions.
- `src/portfolio/<slug>/en.md` and `id.md`: long-form case studies.
- `src/images/projects/<project>/`: explanatory concept covers and existing product screenshots.
- `public/resume.pdf`: the supplied Software Engineer CV dated 8 December 2026, in English. Both locales label its language explicitly.
- `public/fonts/`: self-hosted Inter and Caveat, with their OFL license files.

Keep both languages updated together. Product and technology names remain unchanged where appropriate. Keep dataset counts, estimates, observed outcomes, current work, and qualification candidates clearly distinguished.

## Routes

- `/en/`, `/id/`
- `/<locale>/work/`
- `/<locale>/work/<slug>/`
- `/<locale>/resume/`

The existing `/work/*` and `/resume` Netlify redirects are retained.

See `REDESIGN_NOTES.md` for the delivered scope and validation limits.
