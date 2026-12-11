"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  IndianRupee,
  RefreshCw,
  Network,
  ScanBarcode,
  LayoutGrid,
  Clock,
  FileCheck2,
  ClipboardList,
} from "lucide-react";
import { roles, metrics } from "../../data/content";
import { ChapterHeader } from "./ChapterHeader";
import { TimelineNode } from "./TimelineNode";
import { MetricCounter } from "./MetricCounter";
import { RfqFlow } from "./RfqFlow";
import { WebGLWrapper } from "./scenes/WebGLWrapper";
import { FactoryNetworkFallback } from "./scenes/FactoryNetworkFallback";

const FactoryNetworkScene = dynamic(
  () => import("./scenes/FactoryNetworkScene"),
  {
    ssr: false,
    loading: () => <FactoryNetworkFallback />,
  }
);

const highlightIcons = [
  <IndianRupee key="capex" className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />,
  <RefreshCw key="reuse" className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />,
  <Network key="net" className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />,
  <ScanBarcode key="scan" className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />,
  <LayoutGrid key="layout" className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />,
  <Clock key="takt" className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />,
  <FileCheck2 key="rfq" className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />,
  <ClipboardList key="pfmea" className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />,
];

export function Chapter3() {
  const role = roles[2];
  const capexMetric = metrics.find((m) => m.id === "capex-saved");
  const utilMetric = metrics.find((m) => m.id === "utilization");
  const traceMetric = metrics.find((m) => m.id === "traceability");
  const ultrasonicCycleMetric = metrics.find((m) => m.id === "ultrasonic-cycle");

  const sectionRef = useRef<HTMLElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0.4);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion || window.innerWidth < 768) {
      const id = requestAnimationFrame(() => setScrollProgress(1));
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

  // Live utilization gauge rising from 72% to 80%
  const liveUtilization = Math.round(72 + scrollProgress * 8);

  return (
    <section
      ref={sectionRef}
      id="chapter-3"
      className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8 border-t border-border/40"
      aria-labelledby="chapter-3-heading"
    >
      <div className="max-w-[1280px] mx-auto space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Sticky 3D Factory Network + Utilization Gauge */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 order-2 lg:order-1 space-y-4">
            <div className="relative rounded-2xl border border-border/70 bg-surface/75 backdrop-blur-md p-4 sm:p-6 shadow-xl overflow-hidden">
              <div className="crop-marks" aria-hidden="true">
                <span className="crop-mark-tl" />
                <span className="crop-mark-tr" />
                <span className="crop-mark-bl" />
                <span className="crop-mark-br" />
              </div>

              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-[10px] uppercase tracking-widest text-cyan">
                  3D Network · 13 Plants
                </span>
                <span className="font-mono text-[10px] uppercase tracking-wider text-orange font-bold">
                  319 MACHINES
                </span>
              </div>

              <div className="h-[260px] sm:h-[320px] w-full rounded-xl border border-steel/30 bg-background/60 overflow-hidden">
                <WebGLWrapper
                  fallback={<FactoryNetworkFallback />}
                  label="Isometric 3D network of 13 plants with 319 machines redistributing"
                >
                  <FactoryNetworkScene scrollProgress={scrollProgress} />
                </WebGLWrapper>
              </div>

              {/* Utilization gauge 72% -> 80% */}
              <div className="mt-4 space-y-1.5">
                <div className="flex items-center justify-between font-mono text-[11px]">
                  <span className="text-text-muted">CUTTING UTILIZATION</span>
                  <span className="font-bold text-cyan">
                    {liveUtilization}%{" "}
                    <span className="text-text-muted font-normal">
                      (72% → 80% target)
                    </span>
                  </span>
                </div>
                <div className="h-2 w-full rounded-full bg-steel/40 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-orange to-cyan transition-all duration-150"
                    style={{
                      width: `${Math.min(100, (liveUtilization / 80) * 100)}%`,
                    }}
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
              {capexMetric && (
                <MetricCounter
                  value={capexMetric.value}
                  prefix={capexMetric.prefix}
                  suffix={capexMetric.suffix}
                  display={capexMetric.display}
                  label={capexMetric.label}
                  note="3.5 crore saved via asset redeployment"
                />
              )}
              {utilMetric && (
                <MetricCounter
                  value={utilMetric.value}
                  from={utilMetric.from}
                  suffix={utilMetric.suffix}
                  display={utilMetric.display}
                  label={utilMetric.label}
                  note={utilMetric.note}
                />
              )}
            </div>
          </div>

          {/* Right: Story Header, Milestones & Ultrasonic Kaizen */}
          <div className="lg:col-span-7 space-y-8 order-1 lg:order-2">
            <ChapterHeader
              chapter={role.chapter}
              chapterTitle={role.chapterTitle}
              hook={role.hook}
              title={role.title}
              company={role.company}
              location={role.location}
              dateRange="Jun 2025 – Present"
              headingId="chapter-3-heading"
            />

            <ol className="pt-2" aria-label="Chapter 3 engineering milestones">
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

            {/* Ultrasonic Kaizen Spotlight */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {traceMetric && (
                <MetricCounter
                  value={traceMetric.value}
                  suffix={traceMetric.suffix}
                  display={traceMetric.display}
                  label={traceMetric.label}
                  note="Guided LED navigation + auto barcode"
                />
              )}
              {ultrasonicCycleMetric && (
                <MetricCounter
                  value={ultrasonicCycleMetric.value}
                  display={ultrasonicCycleMetric.display}
                  label={ultrasonicCycleMetric.label}
                  note="Ultrasonic kaizen cycle delta"
                />
              )}
            </div>
          </div>
        </div>

        {/* Animated RFQ to Commissioning Process Flow */}
        <RfqFlow />
      </div>
    </section>
  );
}
