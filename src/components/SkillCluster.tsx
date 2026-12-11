"use client";

import {
  Factory,
  Workflow,
  ScanBarcode,
  Cog,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import type { SkillGroup } from "../../data/content";

interface SkillClusterProps {
  group: SkillGroup;
  isSelected: boolean;
  onSelect: () => void;
}

function getClusterIcon(icon: string) {
  switch (icon) {
    case "factory":
      return <Factory className="w-5 h-5" strokeWidth={1.5} aria-hidden="true" />;
    case "workflow":
      return <Workflow className="w-5 h-5" strokeWidth={1.5} aria-hidden="true" />;
    case "scan-barcode":
      return <ScanBarcode className="w-5 h-5" strokeWidth={1.5} aria-hidden="true" />;
    case "cog":
      return <Cog className="w-5 h-5" strokeWidth={1.5} aria-hidden="true" />;
    case "shield-check":
      return <ShieldCheck className="w-5 h-5" strokeWidth={1.5} aria-hidden="true" />;
    default:
      return <Wrench className="w-5 h-5" strokeWidth={1.5} aria-hidden="true" />;
  }
}

export function SkillCluster({
  group,
  isSelected,
  onSelect,
}: SkillClusterProps) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={isSelected}
      className={`group relative w-full text-left rounded-2xl border p-5 transition-all duration-300 focus-ring ${
        isSelected
          ? "border-orange bg-surface/90 shadow-[0_0_24px_rgba(255,106,19,0.16)]"
          : "border-border/70 bg-surface/65 hover:border-cyan/50 hover:bg-surface/80"
      }`}
    >
      <div className="crop-marks" aria-hidden="true">
        <span className="crop-mark-tl" />
        <span className="crop-mark-tr" />
        <span className="crop-mark-bl" />
        <span className="crop-mark-br" />
      </div>

      <div className="flex items-start justify-between gap-3 mb-4">
        <div className="flex items-center gap-3">
          <div
            className={`w-10 h-10 rounded-lg border flex items-center justify-center transition-colors ${
              isSelected
                ? "border-orange/50 bg-orange/15 text-orange"
                : "border-border bg-background/60 text-cyan group-hover:text-orange"
            }`}
          >
            {getClusterIcon(group.icon)}
          </div>
          <div>
            <h3 className="font-heading font-bold text-base sm:text-lg text-text-off leading-snug">
              {group.name}
            </h3>
            <p className="font-mono text-[10px] uppercase tracking-wider text-text-muted mt-0.5">
              {group.skills.length} capabilities ·{" "}
              {group.chapters.map((c) => `Ch.0${c}`).join(", ")}
            </p>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {group.skills.map((skill) => (
          <span
            key={skill}
            className={`inline-flex items-center px-2.5 py-1 rounded-md font-mono text-[11px] border transition-colors ${
              isSelected
                ? "border-cyan/40 bg-cyan/10 text-text-off"
                : "border-border/60 bg-background/50 text-text-muted group-hover:text-text-off"
            }`}
          >
            {skill}
          </span>
        ))}
      </div>
    </button>
  );
}
