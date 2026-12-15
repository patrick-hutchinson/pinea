// hooks/useScrollToHash.js
"use client";

import { useEffect } from "react";
import { useLenisContext } from "@/context/LenisContext";

// The element id from the URL hash. Ignores anything after the id, such as text a share sheet
// appended ("#<id>%20Share%20this%20event:").
export const getHashId = () => {
  if (typeof window === "undefined" || !window.location.hash) return "";

  let hash = window.location.hash.slice(1);
  try {
    hash = decodeURIComponent(hash);
  } catch {}

  return hash.trim().split(/\s+/)[0] || "";
};

// Position in the document without CSS transforms: page-entrance animations move content
// while they play, and measuring then made links land too low.
const layoutTop = (el) => {
  let top = 0;
  for (let node = el; node; node = node.offsetParent) top += node.offsetTop;
  return top;
};

export const useScrollToHash = (offset = 0, deps = []) => {
  const lenis = useLenisContext();

  useEffect(() => {
    const scroll = () => {
      const id = getHashId();
      if (!id) return;

      const el = document.getElementById(id);
      if (!el) return;

      // Land the target just below the sticky table head where there is one: a fixed offset
      // doesn't match the head's height on every screen size (on mobile it hid the event).
      const stickyHead = [...document.querySelectorAll("main *")].find(
        (node) => getComputedStyle(node).position === "sticky" && node.offsetHeight > 0,
      );
      const stickyTop = stickyHead ? parseFloat(getComputedStyle(stickyHead).top) : NaN;
      const resolvedOffset = Number.isFinite(stickyTop) ? -(stickyTop + stickyHead.offsetHeight) : offset;

      const y = layoutTop(el) + resolvedOffset;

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
