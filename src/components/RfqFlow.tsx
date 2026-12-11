"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { rfqFlow } from "../../data/content";

export function RfqFlow() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      const id = requestAnimationFrame(() =>
        setActiveStep(rfqFlow.length - 1)
      );
      return () => cancelAnimationFrame(id);
    }

    const el = containerRef.current;
    if (!el) return;

    let timer: ReturnType<typeof setInterval> | null = null;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !timer) {
          timer = setInterval(() => {
            setActiveStep((prev) => (prev + 1) % rfqFlow.length);
          }, 1400);
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (timer) clearInterval(timer);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative rounded-2xl border border-border/70 bg-surface/75 backdrop-blur-md p-5 sm:p-6"
    >
      <div className="crop-marks" aria-hidden="true">
        <span className="crop-mark-tl" />
        <span className="crop-mark-tr" />
        <span className="crop-mark-bl" />
        <span className="crop-mark-br" />
      </div>

      <div className="flex items-center justify-between gap-2 mb-4">
        <h3 className="font-heading font-bold text-base sm:text-lg text-text-off">
          RFQ to Commissioning Flow
        </h3>
        <span className="font-mono text-[10px] uppercase tracking-widest text-cyan">
          NPD / CAPEX Pipeline
        </span>
      </div>

      <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {rfqFlow.map((step, idx) => {
          const isCurrent = idx === activeStep;
          const isPassed = idx < activeStep;
          return (
            <li
              key={step}
              className={`relative rounded-xl border p-3 transition-all duration-300 ${
                isCurrent
                  ? "border-orange bg-orange/10 shadow-[0_0_16px_rgba(255,106,19,0.18)]"
                  : isPassed
                  ? "border-cyan/40 bg-cyan/5"
                  : "border-border/50 bg-background/50"
              }`}
            >
              <div className="flex items-center justify-between mb-1.5">
                <span
                  className={`font-mono text-[10px] font-bold ${
                    isCurrent
                      ? "text-orange"
                      : isPassed
                      ? "text-cyan"
                      : "text-text-muted"
                  }`}
                >
                  STAGE 0{idx + 1}
                </span>
                {isPassed ? (
                  <CheckCircle2
                    className="w-3.5 h-3.5 text-cyan"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                ) : (
                  <ArrowRight
                    className={`w-3.5 h-3.5 ${
                      isCurrent ? "text-orange" : "text-text-muted/50"
                    }`}
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                )}
              </div>
              <div className="font-body text-xs sm:text-sm font-medium text-text-off leading-snug">
                {step}
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
