# Roundtable website

Next.js 14 (Pages Router) · React 18 · Tailwind 3 · Founders Grotesk.

```bash
npm install
npm run dev     # local dev
npm run build   # generates robots.txt + sitemap.xml, then builds
npm run lint
```

## Editing content

- `content/projects.json` – the Work index and project pages (order = display order).
  Set `image` to a file in `public/` to replace a placeholder tile with a screenshot;
  set `liveUrl` to show a live link.
- `content/site.json` – intro line, London address/phone, optional `clutchUrl`.

## Domain

`site.config.js` is the only place the domain lives (default `https://roundtable-studio.com`,
overridable with the `SITE_URL` env var). Canonical URLs, Open Graph tags, `robots.txt`
and `sitemap.xml` all derive from it. Next bakes it into the HTML at build time, so after
changing it just redeploy – no code change needed.

`round-table.co.uk` → `roundtable-studio.com` redirects live in `netlify.toml` / `public/_redirects`.
Set `NEXT_PUBLIC_HIDE_PLACEHOLDER_LABEL=true` to hide the "Placeholder" captions.
