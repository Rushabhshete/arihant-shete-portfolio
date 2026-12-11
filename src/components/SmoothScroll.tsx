"use client";

import { useEffect } from "react";
import { initSmoothScroll } from "@/lib/scroll";

export function SmoothScroll() {
  useEffect(() => {
    const cleanup = initSmoothScroll();
    return cleanup;
  }, []);

  return null;
}
