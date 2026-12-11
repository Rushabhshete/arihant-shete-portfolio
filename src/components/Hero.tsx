"use client";

import dynamic from "next/dynamic";
import { ArrowDown, Download, Mail, MapPin, Award } from "lucide-react";
import { person, metrics, heroMetricIds } from "../../data/content";
import { scrollToSection } from "../lib/scroll";
import { MetricCounter } from "./MetricCounter";
import { WebGLWrapper } from "./scenes/WebGLWrapper";
import { WireHarnessFallback } from "./scenes/WireHarnessFallback";

const WireHarnessScene = dynamic(
  () => import("./scenes/WireHarnessScene"),
  {
    ssr: false,
    loading: () => <WireHarnessFallback />,
  }
);

export function Hero() {
  const headlineMetrics = heroMetricIds
    .map((id) => metrics.find((m) => m.id === id))
    .filter((m): m is NonNullable<typeof m> => Boolean(m));

  const handleContactClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      e.preventDefault();
      scrollToSection("contact");
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center pt-24 pb-16 px-4 sm:px-6 lg:px-8"
      aria-labelledby="hero-heading"
    >
      <div className="max-w-[1280px] mx-auto w-full">
        {/* Story opener pill */}
        <div className="flex flex-wrap items-center gap-3 mb-6">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-orange/40 bg-orange/10 text-orange font-mono text-xs font-bold uppercase tracking-wider">
            <span className="w-2 h-2 rounded-full bg-orange animate-pulse" aria-hidden="true" />
            Chapter 0 · The Engineer
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-cyan/30 bg-cyan/10 text-cyan font-mono text-xs">
            <Award className="w-3.5 h-3.5" aria-hidden="true" />
            Lean Six Sigma Black Belt
          </span>
          <span className="inline-flex items-center gap-1.5 text-text-muted font-mono text-xs">
            <MapPin className="w-3.5 h-3.5 text-orange" aria-hidden="true" />
            {person.location}
          </span>
        </div>

        {/* Main 12-column grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left narrative column */}
          <div className="lg:col-span-7 space-y-6">
            <p className="font-mono text-xs sm:text-sm uppercase tracking-widest text-cyan">
              {person.storyTitle}
            </p>

            <h1
              id="hero-heading"
              className="font-heading font-bold text-text-off tracking-tight leading-[1.05] text-[clamp(2.25rem,5vw,4.5rem)]"
            >
              {person.name}
            </h1>

            <p className="font-heading font-medium text-text-off/90 text-[clamp(1.05rem,2vw,1.35rem)]">
              {person.designation}
            </p>

            <p className="font-mono text-xs sm:text-sm text-orange tracking-wide">
              {person.tagline}
            </p>

            <div className="dim-line border-t border-steel/40 pt-4">
              <p className="font-body text-text-muted text-[clamp(0.95rem,1.2vw,1.1rem)] max-w-2xl leading-relaxed">
                {person.summary}
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#chapter-1"
                onClick={(e) => {
                  const target = document.getElementById("chapter-1");
                  if (target) {
                    e.preventDefault();
                    scrollToSection("chapter-1");
                  }
                }}
                className="focus-ring inline-flex items-center gap-2 px-6 min-h-[44px] bg-orange text-background font-body font-semibold rounded-lg hover:bg-orange/90 transition-all active:scale-[0.98]"
              >
                <span>View Story</span>
                <ArrowDown className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href={person.resumePdf}
                download
                className="focus-ring inline-flex items-center gap-2 px-5 min-h-[44px] border border-border bg-surface/60 text-text-off font-body font-semibold rounded-lg hover:border-cyan/60 hover:bg-surface transition-all"
              >
                <Download className="w-4 h-4 text-cyan" aria-hidden="true" />
                <span>Download Resume</span>
              </a>

              <a
                href={`mailto:${person.email}`}
                onClick={handleContactClick}
                className="focus-ring inline-flex items-center gap-2 px-5 min-h-[44px] border border-border bg-surface/40 text-text-off font-body font-semibold rounded-lg hover:border-orange/60 hover:bg-surface transition-all"
              >
                <Mail className="w-4 h-4 text-orange" aria-hidden="true" />
                <span>Contact</span>
              </a>
            </div>
          </div>

          {/* Right 3D Wire-Harness Stage */}
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl border border-border/70 bg-surface/70 backdrop-blur-md p-4 sm:p-6 shadow-2xl overflow-hidden">
              <div className="crop-marks" aria-hidden="true">
                <span className="crop-mark-tl" />
                <span className="crop-mark-tr" />
                <span className="crop-mark-bl" />
                <span className="crop-mark-br" />
              </div>

              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-[10px] uppercase tracking-widest text-cyan">
                  3D Assembly · Wire Harness
                </span>
                <span className="font-mono text-[10px] uppercase tracking-wider text-text-muted">
                  Interactive Parallax
                </span>
              </div>

              <div className="h-[260px] sm:h-[320px] w-full rounded-xl border border-steel/30 bg-background/60 overflow-hidden">
                <WebGLWrapper
                  fallback={<WireHarnessFallback />}
                  label="Interactive 3D wire-harness assembly with barcode traceability scan line"
                >
                  <WireHarnessScene />
                </WebGLWrapper>
              </div>

              <div className="mt-3 flex items-center justify-between font-mono text-[10px] text-text-muted">
                <span>SCAN: BARCODE_TRACE_100%</span>
                <span className="text-orange">TIERS: 1-AUTOMOTIVE</span>
              </div>
            </div>
          </div>
        </div>

        {/* Animated Headline Metrics Row */}
        <div
          className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-4"
          aria-label="Key headline metrics"
        >
          {headlineMetrics.map((metric) => (
            <MetricCounter
              key={metric.id}
              value={metric.value}
              from={metric.from}
              prefix={metric.prefix}
              suffix={metric.suffix}
              display={metric.display}
              label={metric.label}
              note={metric.note}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
