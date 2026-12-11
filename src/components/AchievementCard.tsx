import type { ReactNode } from "react";
import { Award } from "lucide-react";

interface AchievementCardProps {
  title: string;
  year?: string;
  detail: string;
  metricDisplay?: string;
  note?: string;
  children?: ReactNode;
}

export function AchievementCard({
  title,
  year,
  detail,
  metricDisplay,
  note,
  children,
}: AchievementCardProps) {
  return (
    <div className="relative rounded-2xl border border-orange/45 bg-surface/80 backdrop-blur-md p-5 sm:p-6 shadow-xl overflow-hidden">
      <div className="crop-marks" aria-hidden="true">
        <span className="crop-mark-tl" />
        <span className="crop-mark-tr" />
        <span className="crop-mark-bl" />
        <span className="crop-mark-br" />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange/15 border border-orange/40 text-orange font-mono text-xs font-bold uppercase tracking-wider">
          <Award className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
          {title}
          {year ? ` · ${year}` : ""}
        </span>
        {metricDisplay && (
          <span className="font-mono text-sm font-bold text-cyan">
            {metricDisplay}
          </span>
        )}
      </div>

      <p className="font-body text-sm sm:text-base text-text-off leading-relaxed">
        {detail}
      </p>

      {note && (
        <p className="mt-1.5 font-mono text-[11px] text-orange/90">{note}</p>
      )}

      {children && <div className="mt-4">{children}</div>}
    </div>
  );
}
