import Head from "next/head";
import { absoluteUrl, site } from "../lib/site";

type SeoProps = {
  /** Full document title. Defaults to the site title. */
  title?: string;
  description?: string;
  /** Path on the site, e.g. "/work/avanos". Used for canonical + og:url. */
  path?: string;
  /** Path to a social image under /public. */
  image?: string;
  noindex?: boolean;
};

export default function Seo({
  title = site.title,
  description = site.description,
  path = "/",
  image = site.ogImage,
  noindex = false,
}: SeoProps) {
  const url = absoluteUrl(path);
  const imageUrl = absoluteUrl(image);
  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      {noindex && <meta name="robots" content="noindex, follow" />}
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={site.name} />
      <meta property="og:locale" content={site.locale} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={imageUrl} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={imageUrl} />
    </Head>
  );
}
