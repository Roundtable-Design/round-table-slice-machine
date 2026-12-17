/**
 * Single source of truth for the site's domain and identity.
 *
 * To switch domains, change `SITE_URL` in the hosting environment (or the
 * fallback below). Nothing else in the codebase hardcodes a domain: canonical
 * URLs, Open Graph tags, robots.txt and sitemap.xml all read from here.
 *
 * Note: Next.js bakes the URL into the generated HTML at build time, so after
 * changing it, trigger a redeploy (no code change or new commit needed).
 */
const DEFAULT_SITE_URL = "https://roundtable-studio.com";

const siteUrl = (
  process.env.SITE_URL ||
  process.env.NEXT_PUBLIC_SITE_URL ||
  DEFAULT_SITE_URL
).replace(/\/+$/, "");

module.exports = {
  url: siteUrl,
  name: "Roundtable",
  // DRAFT copy – please review
  title: "Roundtable — Digital design studio, London",
  description:
    "Roundtable is a London studio designing and building websites, platforms and apps for organisations with a purpose.",
  locale: "en_GB",
  ogImage: "/og.png",
};
