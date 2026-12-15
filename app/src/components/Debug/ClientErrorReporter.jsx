// TEMPORARY: reports client-side crashes to /api/client-error so they show up in the
// Vercel runtime logs. Remove once the mobile gallery crash is diagnosed.
import { Component, useEffect } from "react";

const report = (payload) => {
  try {
    const body = JSON.stringify({
      ...payload,
      url: window.location.href,
      userAgent: navigator.userAgent,
      lang: document.documentElement.lang,
      translated: document.documentElement.className.includes("translated"),
      time: new Date().toISOString(),
    });
    if (!navigator.sendBeacon?.("/api/client-error", new Blob([body], { type: "application/json" }))) {
      fetch("/api/client-error", { method: "POST", body, headers: { "Content-Type": "application/json" }, keepalive: true });
    }
  } catch {
    // never let reporting break the page
  }
};

const describe = (error) => ({
  name: error?.name,
  message: String(error?.message || error),
  stack: String(error?.stack || "").slice(0, 4000),
});

export class ClientErrorBoundary extends Component {
  state = { error: null };

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error, info) {
    report({ source: "react-boundary", ...describe(error), componentStack: String(info?.componentStack || "").slice(0, 4000) });
  }

  render() {
    if (this.state.error) {
      return (
        <div style={{ padding: 16, fontFamily: "sans-serif" }}>
          <p>Application error: a client-side exception has occurred.</p>
          <p style={{ fontSize: 12, opacity: 0.7, wordBreak: "break-word" }}>{String(this.state.error?.message || "")}</p>
        </div>
      );
    }
    return this.props.children;
  }
}

export const useGlobalErrorReporting = () => {
  useEffect(() => {
    const onError = (event) => report({ source: "window-error", ...describe(event.error || event.message) });
    const onRejection = (event) => report({ source: "unhandledrejection", ...describe(event.reason) });

    window.addEventListener("error", onError);
    window.addEventListener("unhandledrejection", onRejection);
    return () => {
      window.removeEventListener("error", onError);
      window.removeEventListener("unhandledrejection", onRejection);
    };
  }, []);
};
