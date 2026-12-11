"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Cog, Ruler, Crosshair, Droplets } from "lucide-react";
import { roles, metrics } from "../../data/content";
import { ChapterHeader } from "./ChapterHeader";
import { TimelineNode } from "./TimelineNode";
import { MetricCounter } from "./MetricCounter";
import { WebGLWrapper } from "./scenes/WebGLWrapper";
import { VmcFallback } from "./scenes/VmcFallback";

const VmcScene = dynamic(() => import("./scenes/VmcScene"), {
  ssr: false,
  loading: () => <VmcFallback />,
});

const highlightIcons = [
  <Cog key="cog" className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />,
  <Ruler key="ruler" className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />,
  <Crosshair key="cmm" className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />,
  <Droplets key="coolant" className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />,
];

export function Chapter1() {
  const role = roles[0];
  const coolantMetric = metrics.find((m) => m.id === "coolant-savings");
  const sectionRef = useRef<HTMLElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0.35);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion || window.innerWidth < 768) {
      const id = requestAnimationFrame(() => setScrollProgress(0.85));
      return () => cancelAnimationFrame(id);
    }

    gsap.registerPlugin(ScrollTrigger);
    const el = sectionRef.current;
    if (!el) return;

    const trigger = ScrollTrigger.create({
      trigger: el,
      start: "top 75%",
      end: "bottom 40%",
      scrub: true,
      onUpdate: (self) => {
        setScrollProgress(self.progress);
      },
    });

    return () => {
      trigger.kill();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="chapter-1"
      className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8 border-t border-border/40"
      aria-labelledby="chapter-1-heading"
    >
      <div className="max-w-[1280px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Sticky 3D VMC + CMM Stage on Desktop */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 order-2 lg:order-1">
            <div className="relative rounded-2xl border border-border/70 bg-surface/75 backdrop-blur-md p-4 sm:p-6 shadow-xl overflow-hidden">
              <div className="crop-marks" aria-hidden="true">
                <span className="crop-mark-tl" />
                <span className="crop-mark-tr" />
                <span className="crop-mark-bl" />
                <span className="crop-mark-br" />
              </div>

              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-[10px] uppercase tracking-widest text-orange">
                  3D Machining · VMC / HMC
                </span>
                <span className="font-mono text-[10px] uppercase tracking-wider text-cyan">
                  {scrollProgress > 0.8 ? "CMM: IN SPEC" : "TOOLPATH ACTIVE"}
                </span>
              </div>

              <div className="h-[260px] sm:h-[320px] w-full rounded-xl border border-steel/30 bg-background/60 overflow-hidden">
                <WebGLWrapper
                  fallback={<VmcFallback />}
                  label="3D VMC machining centre with moving cutting tool and CMM inspection probe"
                >
                  <VmcScene scrollProgress={scrollProgress} />
                </WebGLWrapper>
              </div>

              {/* Scroll-driven toolpath indicator */}
              <div className="mt-3 space-y-1.5">
                <div className="flex items-center justify-between font-mono text-[10px] text-text-muted">
                  <span>TOOLPATH PROGRESS</span>
                  <span className="text-text-off">
                    {Math.round(scrollProgress * 100)}%
                  </span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-steel/40 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-orange to-cyan transition-all duration-100"
                    style={{ width: `${Math.round(scrollProgress * 100)}%` }}
                  />
                </div>
              </div>
            </div>

            {coolantMetric && (
              <div className="mt-4">
                <MetricCounter
                  value={coolantMetric.value}
                  prefix={coolantMetric.prefix}
                  display={coolantMetric.display}
                  label={coolantMetric.label}
                  note="Through-coolant upgrade · longer tool life & lower rejections"
                />
              </div>
            )}
          </div>

          {/* Right: Story Header & Beats */}
          <div className="lg:col-span-7 space-y-8 order-1 lg:order-2">
            <ChapterHeader
              chapter={role.chapter}
              chapterTitle={role.chapterTitle}
              hook={role.hook}
              title={role.title}
              company={role.company}
              location={role.location}
              dateRange="Jan 2021 – Apr 2022"
              headingId="chapter-1-heading"
            />

            <ol className="pt-2" aria-label="Chapter 1 engineering milestones">
              {role.highlights.map((item, idx) => {
                const linkedMetric = item.metricId
                  ? metrics.find((m) => m.id === item.metricId)
                  : undefined;

                return (
                  <TimelineNode
                    key={idx}
                    index={idx}
                    text={item.text}
                    icon={highlightIcons[idx % highlightIcons.length]}
                    metricDisplay={linkedMetric?.display}
                  />
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
