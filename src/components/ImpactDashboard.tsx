"use client";

import { BarChart3 } from "lucide-react";
import { impactDashboardIds, metrics } from "../../data/content";
import { MetricCounter } from "./MetricCounter";

export function ImpactDashboard() {
  const dashboardMetrics = impactDashboardIds
    .map((id) => metrics.find((m) => m.id === id))
    .filter((m): m is NonNullable<typeof m> => Boolean(m));

  // Mini chart comparison data derived strictly from data/content.ts
  const savingsBars = [
    { label: "CAPEX Reuse (Yazaki)", value: 350, display: "INR 35M" },
    { label: "Blade Local. / yr (TE)", value: 10, display: "INR 10L/yr" },
    { label: "Coolant / yr (Shree Ram)", value: 2, display: "INR 2L/yr" },
  ];

  return (
    <section
      id="impact"
      className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8 border-t border-border/40"
      aria-labelledby="impact-heading"
    >
      <div className="max-w-[1280px] mx-auto space-y-10">
        <header className="max-w-3xl space-y-3">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-cyan/40 bg-cyan/10 text-cyan font-mono text-xs font-bold uppercase tracking-wider">
            <BarChart3 className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
            Impact Dashboard
          </span>
          <h2
            id="impact-heading"
            className="font-heading font-bold text-text-off tracking-tight leading-tight text-[clamp(1.75rem,3.5vw,2.75rem)]"
          >
            Impact by the numbers
          </h2>
          <p className="font-body text-text-muted text-sm sm:text-base">
            Verified operational, capital, and quality outcomes across three manufacturing environments.
          </p>
        </header>

        {/* Mini Visual Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* Financial Savings Breakdown */}
          <div className="relative rounded-2xl border border-border/70 bg-surface/75 backdrop-blur-sm p-5 sm:p-6">
            <div className="crop-marks" aria-hidden="true">
              <span className="crop-mark-tl" />
              <span className="crop-mark-tr" />
              <span className="crop-mark-bl" />
              <span className="crop-mark-br" />
            </div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-heading font-bold text-base text-text-off">
                CAPEX &amp; Cost Savings (INR Lakhs)
              </h3>
              <span className="font-mono text-[10px] uppercase tracking-wider text-orange">
                Verified Totals
              </span>
            </div>
            <div className="space-y-3.5">
              {savingsBars.map((bar) => {
                const widthPct = Math.max(8, Math.round((bar.value / 350) * 100));
                return (
                  <div key={bar.label} className="space-y-1">
                    <div className="flex items-center justify-between font-mono text-xs">
                      <span className="text-text-muted">{bar.label}</span>
                      <span className="font-bold text-text-off">{bar.display}</span>
                    </div>
                    <div className="h-2.5 w-full rounded-full bg-steel/40 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-orange to-cyan"
                        style={{ width: `${widthPct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Efficiency & Utilization Gains */}
          <div className="relative rounded-2xl border border-border/70 bg-surface/75 backdrop-blur-sm p-5 sm:p-6">
            <div className="crop-marks" aria-hidden="true">
              <span className="crop-mark-tl" />
              <span className="crop-mark-tr" />
              <span className="crop-mark-bl" />
              <span className="crop-mark-br" />
            </div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-heading font-bold text-base text-text-off">
                Network Utilization &amp; Traceability
              </h3>
              <span className="font-mono text-[10px] uppercase tracking-wider text-cyan">
                13 Plants · 319 Machines
              </span>
            </div>
            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="rounded-xl border border-border/60 bg-background/55 p-3">
                <div className="font-mono text-xl sm:text-2xl font-bold text-cyan">
                  72%→80%
                </div>
                <div className="font-mono text-[10px] uppercase text-text-muted mt-1">
                  Cutting Util.
                </div>
              </div>
              <div className="rounded-xl border border-border/60 bg-background/55 p-3">
                <div className="font-mono text-xl sm:text-2xl font-bold text-orange">
                  12%
                </div>
                <div className="font-mono text-[10px] uppercase text-text-muted mt-1">
                  Cycle Cut (TE)
                </div>
              </div>
              <div className="rounded-xl border border-border/60 bg-background/55 p-3">
                <div className="font-mono text-xl sm:text-2xl font-bold text-emerald-400">
                  100%
                </div>
                <div className="font-mono text-[10px] uppercase text-text-muted mt-1">
                  Traceability
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* All 9 Impact Metrics Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {dashboardMetrics.map((metric) => (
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
