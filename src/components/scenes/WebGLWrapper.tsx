"use client";

import { useEffect, useState, type ReactNode } from "react";

interface WebGLWrapperProps {
  children: ReactNode;
  fallback: ReactNode;
  className?: string;
  label?: string;
}

export function WebGLWrapper({
  children,
  fallback,
  className = "",
  label = "Interactive 3D visualization",
}: WebGLWrapperProps) {
  const [canRender3D, setCanRender3D] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      return;
    }

    let rafId: number | null = null;
    try {
      const canvas = document.createElement("canvas");
      const gl =
        canvas.getContext("webgl2") ||
        canvas.getContext("webgl") ||
        canvas.getContext("experimental-webgl");

      const lowConcurrency =
        typeof navigator.hardwareConcurrency === "number" &&
        navigator.hardwareConcurrency <= 2;

      if (gl && !lowConcurrency) {
        rafId = requestAnimationFrame(() => setCanRender3D(true));
      }
    } catch {
      // Fallback SVG remains active
    }

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      className={`relative w-full h-full ${className}`}
      role="img"
      aria-label={label}
    >
      {canRender3D ? children : fallback}
    </div>
  );
}
