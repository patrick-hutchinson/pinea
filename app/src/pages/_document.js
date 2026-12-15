import { Head, Html, Main, NextScript } from "next/document";

export default function Document() {
  return (
    // translate="no": the site has its own DE/EN versions. Browser auto-translation (Chrome on
    // mobile) rewrites React-managed text nodes and crashes the page when they later update.
    <Html lang="en" data-theme="light" translate="no" suppressHydrationWarning>
      <Head>
        <meta name="google" content="notranslate" />
        {/* iOS WebKit wraps detected addresses/dates/phone numbers in its own links, which
            changes React-managed text nodes and crashed the event gallery on iPhones. */}
        <meta name="format-detection" content="telephone=no, date=no, address=no, email=no" />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
