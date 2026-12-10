# Deployment

Run `npm run check` and `npm run build` with Node.js 20+. Publish `dist/` as a static website.

Netlify's included configuration uses `npm run build` and `dist`. The included build can also be deployed manually by uploading the contents of `dist/`.

Set `siteUrl` in `src/data/site.json` to the real public domain before rebuilding if it differs from the current CV's `https://mkfauz.netlify.app`.

A local development server is available with `npm run dev` at `http://127.0.0.1:4173`. Optional `--host` and `--port` flags are supported.

This package has not been published to the existing Netlify site.
