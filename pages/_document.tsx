import { Html, Head, Main, NextScript } from "next/document";

export default function Document() {
  return (
    <Html lang="en-GB">
      <Head>
        {/* Google Search Console verification – keep. */}
        <meta
          name="google-site-verification"
          content="7DkIWCYB2-_O5Ou64E0NTMkt1WW0NIH5Cd6apQzz_eo"
        />
        <meta name="theme-color" content="#F6F4EE" />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link
          rel="preload"
          href="/fonts/founders-grotesk-light.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/founders-grotesk-regular.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
