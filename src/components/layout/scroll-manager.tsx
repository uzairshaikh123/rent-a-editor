"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

function isPageReload() {
  const nav = performance.getEntriesByType("navigation")[0] as
    | PerformanceNavigationTiming
    | undefined;
  return nav?.type === "reload";
}

export function ScrollManager() {
  const pathname = usePathname();
  const isInitialMount = useRef(true);

  useEffect(() => {
    if ("scrollRestoration" in history) {
      history.scrollRestoration = "manual";
    }
  }, []);

  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false;
      if (isPageReload()) {
        window.scrollTo({ top: 0, left: 0 });
      }
      return;
    }

    window.scrollTo({ top: 0, left: 0 });
  }, [pathname]);

  return null;
}
