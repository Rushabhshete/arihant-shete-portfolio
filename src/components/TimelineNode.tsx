import type { ReactNode } from "react";

interface TimelineNodeProps {
  index: number;
  text: string;
  icon: ReactNode;
  metricDisplay?: string;
  metricLabel?: string;
}

export function TimelineNode({
  index,
  text,
  icon,
  metricDisplay,
  metricLabel,
}: TimelineNodeProps) {
  return (
    <li className="relative pl-10 pb-6 last:pb-0 group">
      {/* Vertical connector line */}
      <span
        aria-hidden="true"
        className="absolute left-3.5 top-8 bottom-0 w-px bg-steel/50 group-last:hidden"
      />

      {/* Station node */}
      <span
        aria-hidden="true"
        className="absolute left-0 top-1 w-7 h-7 rounded-md border border-border bg-surface flex items-center justify-center text-orange group-hover:border-orange/60 transition-colors"
      >
        {icon}
      </span>

      <div className="relative rounded-xl border border-border/60 bg-surface/65 backdrop-blur-sm p-4 transition-colors hover:border-cyan/40">
        <div className="crop-marks" aria-hidden="true">
          <span className="crop-mark-tl" />
          <span className="crop-mark-tr" />
          <span className="crop-mark-bl" />
          <span className="crop-mark-br" />
        </div>

        <div className="flex items-start justify-between gap-3">
          <span className="font-mono text-[10px] uppercase tracking-widest text-text-muted">
            OP-{String(index + 1).padStart(2, "0")}
          </span>
          {metricDisplay && (
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full border border-orange/40 bg-orange/10 font-mono text-[11px] font-bold text-orange">
              {metricDisplay}
              {metricLabel ? ` · ${metricLabel}` : ""}
            </span>
          )}
        </div>

        <p className="mt-2 font-body text-sm sm:text-base text-text-off/95 leading-relaxed">
          {text}
        </p>
      </div>
    </li>
  );
}
