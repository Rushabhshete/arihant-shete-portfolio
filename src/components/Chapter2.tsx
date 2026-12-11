"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Workflow,
  Factory,
  Gauge,
  IndianRupee,
  FileSpreadsheet,
  Clock,
  ShieldCheck,
  Wrench,
  LayoutGrid,
} from "lucide-react";
import { roles, metrics, awards } from "../../data/content";
import { ChapterHeader } from "./ChapterHeader";
import { TimelineNode } from "./TimelineNode";
import { MetricCounter } from "./MetricCounter";
import { AchievementCard } from "./AchievementCard";
import { FloorLayoutCompare } from "./FloorLayoutCompare";
import { WebGLWrapper } from "./scenes/WebGLWrapper";
import { AssemblyLineFallback } from "./scenes/AssemblyLineFallback";

const AssemblyLineScene = dynamic(
  () => import("./scenes/AssemblyLineScene"),
  {
    ssr: false,
    loading: () => <AssemblyLineFallback />,
  }
);

const highlightIcons = [
  <Workflow key="wf" className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />,
  <Factory key="fac" className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />,
  <Gauge key="gauge" className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />,
  <IndianRupee key="inr" className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />,
  <FileSpreadsheet key="rfq" className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />,
  <Clock key="takt" className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />,
  <ShieldCheck key="qa" className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />,
  <Wrench key="tool" className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />,
  <LayoutGrid key="layout" className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />,
];

export function Chapter2() {
  const role = roles[1];
  const starAward = awards[0];
  const cycleMetric = metrics.find((m) => m.id === "cycle-time-te");
  const bladeMetric = metrics.find((m) => m.id === "blade-localization");
  const areaMetric = metrics.find((m) => m.id === "floor-area");

  const sectionRef = useRef<HTMLElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0.2);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion || window.innerWidth < 768) {
      const id = requestAnimationFrame(() => setScrollProgress(0.9));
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

  const isBalanced = scrollProgress > 0.55;

  return (
    <section
      ref={sectionRef}
      id="chapter-2"
      className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8 border-t border-border/40"
      aria-labelledby="chapter-2-heading"
    >
      <div className="max-w-[1280px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Story Header, Milestones & Star of the Quarter */}
          <div className="lg:col-span-7 space-y-8">
            <ChapterHeader
              chapter={role.chapter}
              chapterTitle={role.chapterTitle}
              hook={role.hook}
              title={role.title}
              company={role.company}
              location={role.location}
              dateRange="Apr 2022 – Jun 2025"
              headingId="chapter-2-heading"
            />

            <ol className="pt-2" aria-label="Chapter 2 engineering milestones">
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

            {/* Star of the Quarter 2023 + Before/After Floor Layout */}
            {starAward && areaMetric && (
              <AchievementCard
                title={starAward.title}
                year={starAward.year}
                detail={starAward.detail}
                metricDisplay={areaMetric.display}
                note={areaMetric.note}
              >
                <FloorLayoutCompare areaDisplay={areaMetric.display} />
              </AchievementCard>
            )}
          </div>

          {/* Right: Sticky 3D Assembly Line Stage + Key Metrics */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-4">
            <div className="relative rounded-2xl border border-border/70 bg-surface/75 backdrop-blur-md p-4 sm:p-6 shadow-xl overflow-hidden">
              <div className="crop-marks" aria-hidden="true">
                <span className="crop-mark-tl" />
                <span className="crop-mark-tr" />
                <span className="crop-mark-bl" />
                <span className="crop-mark-br" />
              </div>

              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-[10px] uppercase tracking-widest text-cyan">
                  3D Line · Takt Balancing
                </span>
                <span
                  className={`font-mono text-[10px] uppercase tracking-wider font-bold ${
                    isBalanced ? "text-emerald-400" : "text-orange"
                  }`}
                >
                  {isBalanced ? "STATUS: BALANCED" : "BOTTLENECK DETECTED"}
                </span>
              </div>

              <div className="h-[260px] sm:h-[320px] w-full rounded-xl border border-steel/30 bg-background/60 overflow-hidden">
                <WebGLWrapper
                  fallback={<AssemblyLineFallback />}
                  label="3D assembly line with conveyor and workstations balancing from bottleneck to takt flow"
                >
                  <AssemblyLineScene scrollProgress={scrollProgress} />
                </WebGLWrapper>
              </div>

              <div className="mt-3 space-y-1.5">
                <div className="flex items-center justify-between font-mono text-[10px] text-text-muted">
                  <span>LINE BALANCE</span>
                  <span className="text-text-off">
                    {Math.round(scrollProgress * 100)}%
                  </span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-steel/40 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-orange to-emerald-400 transition-all duration-100"
                    style={{ width: `${Math.round(scrollProgress * 100)}%` }}
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
              {cycleMetric && (
                <MetricCounter
                  value={cycleMetric.value}
                  suffix={cycleMetric.suffix}
                  display={cycleMetric.display}
                  label={cycleMetric.label}
                  note="Kaizen, 5S & Takt-time balancing"
                />
              )}
              {bladeMetric && (
                <MetricCounter
                  value={bladeMetric.value}
                  prefix={bladeMetric.prefix}
                  display={bladeMetric.display}
                  label={bladeMetric.label}
                  note="Auto cutting machine blade localization"
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
