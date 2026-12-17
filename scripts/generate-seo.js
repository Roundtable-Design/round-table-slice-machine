/**
 * Writes public/robots.txt and public/sitemap.xml from site.config.js and
 * content/projects.json. Runs automatically before `npm run build`, so the
 * domain only ever needs changing in site.config.js / the SITE_URL env var.
 */
const fs = require("fs");
const path = require("path");
const site = require("../site.config");
const projects = require("../content/projects.json");

const root = path.join(__dirname, "..", "public");
const paths = ["/", ...projects.map((p) => `/work/${p.slug}`)];
const today = new Date().toISOString().slice(0, 10);

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths
  .map(
    (p) =>
      `  <url>\n    <loc>${site.url}${p}</loc>\n    <lastmod>${today}</lastmod>\n  </url>`
  )
  .join("\n")}
</urlset>
`;

const robots = `User-agent: *
Allow: /

Sitemap: ${site.url}/sitemap.xml
`;

fs.writeFileSync(path.join(root, "sitemap.xml"), sitemap);
fs.writeFileSync(path.join(root, "robots.txt"), robots);
console.log(`SEO files written for ${site.url}`);
