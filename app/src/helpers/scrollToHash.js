// hooks/useScrollToHash.js
"use client";

import { useEffect } from "react";
import { useLenisContext } from "@/context/LenisContext";

export const useScrollToHash = (offset = 0, deps = []) => {
  const lenis = useLenisContext();

  useEffect(() => {
    const scroll = () => {
      if (!window.location.hash) return;

      const id = window.location.hash.slice(1);
      const el = document.getElementById(id);
      if (!el) return;

      // Land the target just below the sticky table head where there is one: a fixed offset
      // doesn't match the head's height on every screen size (on mobile it hid the event).
      const stickyHead = [...document.querySelectorAll("main *")].find(
        (node) => getComputedStyle(node).position === "sticky" && node.offsetHeight > 0,
      );
      const stickyTop = stickyHead ? parseFloat(getComputedStyle(stickyHead).top) : NaN;
      const resolvedOffset = Number.isFinite(stickyTop) ? -(stickyTop + stickyHead.offsetHeight) : offset;

      const y = el.getBoundingClientRect().top + window.scrollY + resolvedOffset;

      if (lenis) {
        lenis.scrollTo(y, { duration: 0.8 });
      } else {
        window.scrollTo({ top: y, behavior: "auto" });
        requestAnimationFrame(() => {
          window.scrollTo({ top: y, behavior: "smooth" });
        });
      }
    };

    const handleTransitionFinished = () => {
      // double rAF ensures layout is settled
      requestAnimationFrame(() => {
        requestAnimationFrame(scroll);
      });
    };

    // direct load
    handleTransitionFinished();

    // Web fonts change line wrapping (e.g. long event descriptions), which moves the target
    // after the first scroll. Scroll once more when they're loaded; a no-op if nothing moved.
    let cancelled = false;
    document.fonts?.ready?.then(() => {
      if (!cancelled) handleTransitionFinished();
    });

    window.addEventListener("hashchange", handleTransitionFinished);
    window.addEventListener("view-transition-finished", handleTransitionFinished);

    return () => {
      cancelled = true;
      window.removeEventListener("hashchange", handleTransitionFinished);
      window.removeEventListener("view-transition-finished", handleTransitionFinished);
    };
  }, [lenis, offset, ...deps]);
};
