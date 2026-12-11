"use client";

import { useEffect, useRef, useState } from "react";
import { PLACEHOLDER } from "../../data/content";

interface MetricCounterProps {
  value: number | null;
  from?: number;
  prefix?: string;
  suffix?: string;
  display?: string;
  label: string;
  note?: string;
  durationMs?: number;
}

export function MetricCounter({
  value,
  from = 0,
  prefix = "",
  suffix = "",
  display,
  label,
  note,
  durationMs = 1100,
}: MetricCounterProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState<number>(value ?? 0);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    if (value === null) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      return;
    }

    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          const startTime = performance.now();
          const startVal = from;
          const delta = value - startVal;

          const tick = (now: number) => {
            const elapsed = now - startTime;
            const t = Math.min(1, elapsed / durationMs);
            // cubic-bezier(0.22, 1, 0.36, 1)-like easeOutQuint
            const eased = 1 - Math.pow(1 - t, 3);
            setCurrent(Math.round(startVal + delta * eased));
            if (t < 1) {
              requestAnimationFrame(tick);
            } else {
              setCurrent(value);
            }
          };

          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [value, from, durationMs, hasAnimated]);

  const formattedValue =
    value === null
      ? PLACEHOLDER
      : `${prefix}${current.toLocaleString("en-IN")}${suffix}`;

  return (
    <div
      ref={ref}
      className="relative rounded-xl border border-border/70 bg-surface/75 backdrop-blur-sm p-4 transition-colors hover:border-orange/50"
    >
      <div className="crop-marks" aria-hidden="true">
        <span className="crop-mark-tl" />
        <span className="crop-mark-tr" />
        <span className="crop-mark-bl" />
        <span className="crop-mark-br" />
      </div>

      <div
        className={`font-mono font-bold tracking-tight text-2xl sm:text-3xl ${
          value === null ? "text-orange/90" : "text-text-off"
        }`}
        aria-label={display ? `${label}: ${display}` : `${label}: ${formattedValue}`}
      >
        {value === null ? (
          <span className="inline-block px-2 py-0.5 text-sm rounded border border-dashed border-orange/60 bg-orange/10 text-orange">
            {PLACEHOLDER}
          </span>
        ) : (
          formattedValue
        )}
      </div>

      <div className="mt-1.5 font-mono text-[11px] uppercase tracking-wider text-text-muted leading-snug">
        {label}
      </div>

      {note && (
        <div className="mt-1 font-mono text-[10px] text-cyan/90">
          {note}
        </div>
      )}
    </div>
  );
}
