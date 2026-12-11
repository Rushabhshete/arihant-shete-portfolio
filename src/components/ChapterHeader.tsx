import { Calendar, MapPin } from "lucide-react";

interface ChapterHeaderProps {
  chapter: number;
  chapterTitle: string;
  hook: string;
  title: string;
  company: string;
  location: string;
  dateRange: string;
  headingId: string;
}

export function ChapterHeader({
  chapter,
  chapterTitle,
  hook,
  title,
  company,
  location,
  dateRange,
  headingId,
}: ChapterHeaderProps) {
  return (
    <header className="space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-orange/40 bg-orange/10 text-orange font-mono text-xs font-bold uppercase tracking-wider">
          Chapter 0{chapter} · {chapterTitle}
        </span>
        <span className="inline-flex items-center gap-1.5 font-mono text-xs text-text-muted">
          <Calendar className="w-3.5 h-3.5 text-cyan" aria-hidden="true" />
          {dateRange}
        </span>
        <span className="inline-flex items-center gap-1.5 font-mono text-xs text-text-muted">
          <MapPin className="w-3.5 h-3.5 text-orange" aria-hidden="true" />
          {location}
        </span>
      </div>

      <p className="font-heading font-semibold text-cyan text-[clamp(1.1rem,2.2vw,1.5rem)] leading-snug">
        “{hook}”
      </p>

      <div>
        <h2
          id={headingId}
          className="font-heading font-bold text-text-off tracking-tight leading-tight text-[clamp(1.75rem,3.5vw,2.75rem)]"
        >
          {title}
        </h2>
        <p className="font-body text-text-muted text-base sm:text-lg mt-1">
          {company}
        </p>
      </div>
    </header>
  );
}
