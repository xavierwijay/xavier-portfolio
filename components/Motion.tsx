"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

export function Motion() {
  const path = usePathname();
  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const limited =
      navigator.hardwareConcurrency <= 2 ||
      ((navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8) <
        4;
    let cleanup: (() => void) | undefined;
    let version = 0;
    async function start() {
      const ticket = ++version;
      cleanup?.();
      cleanup = undefined;
      if (reduced.matches || limited) return;
      const { animatePage } = await import("../lib/motion");
      if (ticket === version) cleanup = animatePage();
    }
    start();
    reduced.addEventListener("change", start);
    return () => {
      ++version;
      cleanup?.();
      reduced.removeEventListener("change", start);
    };
  }, [path]);
  return null;
}
