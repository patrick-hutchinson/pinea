import "@/styles/globals.css";
import "@/styles/fonts.css";
import "lenis/dist/lenis.css";

import { SpeedInsights } from "@vercel/speed-insights/next";

import { useRouter } from "next/router";

import PagesShell from "@/components/Layout/PagesShell";
import { ClientErrorBoundary, useGlobalErrorReporting } from "@/components/Debug/ClientErrorReporter";

export default function App({ Component, pageProps }) {
  useGlobalErrorReporting();
  const router = useRouter();
  const shell = pageProps?.__shell || {};
  const routeKey = router.asPath.split("#")[0];

  return (
    <>
      <SpeedInsights />

      <ClientErrorBoundary>
        <PagesShell routeKey={routeKey} shell={shell} darkMode={pageProps?.portfolio?.darkmode === true}>
          <Component {...pageProps} />
        </PagesShell>
      </ClientErrorBoundary>
    </>
  );
}
