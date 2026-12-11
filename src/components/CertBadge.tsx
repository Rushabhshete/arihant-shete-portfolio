import { BadgeCheck, Calendar } from "lucide-react";
import type { Certification } from "../../data/content";

interface CertBadgeProps {
  cert: Certification;
  index: number;
}

function formatCertDate(isoDate: string): string {
  const [year, month, day] = isoDate.split("-").map(Number);
  if (!year || !month || !day) return isoDate;
  const d = new Date(Date.UTC(year, month - 1, day));
  return d.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

export function CertBadge({ cert, index }: CertBadgeProps) {
  const isBlackBelt = cert.name.toLowerCase().includes("black belt");
  const isGreenBelt = cert.name.toLowerCase().includes("green belt");

  const accentClasses = isBlackBelt
    ? "border-orange/60 bg-orange/15 text-orange"
    : isGreenBelt
    ? "border-emerald-400/50 bg-emerald-400/10 text-emerald-400"
    : "border-cyan/40 bg-cyan/10 text-cyan";

  return (
    <li className="relative pl-10 pb-6 last:pb-0 group">
      {/* Vertical timeline connector */}
      <span
        aria-hidden="true"
        className="absolute left-3.5 top-8 bottom-0 w-px bg-steel/50 group-last:hidden"
      />

      {/* Timeline node */}
      <span
        aria-hidden="true"
        className={`absolute left-0 top-1 w-7 h-7 rounded-full border flex items-center justify-center ${accentClasses}`}
      >
        <BadgeCheck className="w-4 h-4" strokeWidth={1.5} />
      </span>

      <div className="relative rounded-xl border border-border/70 bg-surface/75 backdrop-blur-sm p-4 transition-colors hover:border-orange/50">
        <div className="crop-marks" aria-hidden="true">
          <span className="crop-mark-tl" />
          <span className="crop-mark-tr" />
          <span className="crop-mark-bl" />
          <span className="crop-mark-br" />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <span
            className={`inline-flex items-center px-2.5 py-0.5 rounded-full border font-mono text-[10px] font-bold uppercase tracking-wider ${accentClasses}`}
          >
            CERT-0{index + 1}
          </span>
          <span className="inline-flex items-center gap-1.5 font-mono text-xs text-text-muted">
            <Calendar className="w-3.5 h-3.5 text-cyan" strokeWidth={1.5} aria-hidden="true" />
            {formatCertDate(cert.date)}
          </span>
        </div>

        <h4 className="mt-2 font-heading font-bold text-base sm:text-lg text-text-off">
          {cert.name}
        </h4>
        <p className="font-body text-xs sm:text-sm text-text-muted mt-0.5">
          {cert.issuer}
        </p>
      </div>
    </li>
  );
}
