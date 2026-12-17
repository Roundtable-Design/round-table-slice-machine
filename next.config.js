const site = require("./site.config");

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Keeps the build compatible with plain static hosting (no image server).
  images: { unoptimized: true },
  // Expose the configured site URL identically to server and client renders.
  env: { NEXT_PUBLIC_SITE_URL: site.url },
};

module.exports = nextConfig;
