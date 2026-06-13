"use client";

import { scrollToSection } from "@/lib/scroll";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

export function LandingHashScroll() {
  const pathname = usePathname();

  useEffect(() => {
    if (pathname !== "/") return;

    const nav = performance.getEntriesByType("navigation")[0] as
      | PerformanceNavigationTiming
      | undefined;
    if (nav?.type === "reload") return;

    const scrollToHash = () => {
      const hash = window.location.hash.replace(/^#/, "");
      if (hash) {
        setTimeout(() => scrollToSection(hash), 150);
      }
    };

    scrollToHash();
    window.addEventListener("hashchange", scrollToHash);
    return () => window.removeEventListener("hashchange", scrollToHash);
  }, [pathname]);

  return null;
}
