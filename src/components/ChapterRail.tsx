"use client";

import { useEffect, useState } from "react";
import { nav } from "../../data/content";
import { scrollToSection } from "../lib/scroll";

export function ChapterRail() {
  const [activeChapter, setActiveChapter] = useState<string>("hero");
  const [progress, setProgress] = useState<number>(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveChapter(entry.target.id);
          }
        });
      },
      { rootMargin: "-15% 0% -65% 0%", threshold: 0 }
    );

    nav.forEach((chapter) => {
      const el = document.getElementById(chapter.id);
      if (el) observer.observe(el);
    });

    const handleScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0) {
        const pct = Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100));
        setProgress(pct);
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <aside
      className="fixed top-24 left-3 xl:left-5 z-40 hidden xl:flex flex-col items-center"
      aria-label="Production line chapter progress"
    >
      {/* Conveyor progress track */}
      <div className="relative flex flex-col items-center">
        <div
          aria-hidden="true"
          className="absolute top-5 bottom-5 w-px bg-steel/40 left-1/2 -translate-x-1/2"
        >
          <div
            className="w-full bg-orange/80 transition-all duration-150"
            style={{ height: `${progress}%` }}
          />
          {/* Moving conveyor part */}
          <div
            className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-xs rotate-45 bg-orange shadow-[0_0_10px_rgba(255,106,19,0.75)] border border-background transition-all duration-150"
            style={{ top: `${progress}%` }}
          />
        </div>

        {nav.map((chapter, idx) => {
          const isActive = activeChapter === chapter.id;
          return (
            <button
              key={chapter.id}
              type="button"
              onClick={() => scrollToSection(chapter.id)}
              title={chapter.label}
              aria-label={`Jump to ${chapter.label}`}
              aria-current={isActive ? "step" : undefined}
              className="group relative w-11 h-11 flex items-center justify-center focus-ring rounded-full"
            >
              <span
                className={`w-7 h-7 rounded-full flex items-center justify-center font-mono text-[10px] font-bold transition-all duration-300 ${
                  isActive
                    ? "bg-orange text-background border border-orange shadow-[0_0_14px_rgba(255,106,19,0.55)] scale-110"
                    : "bg-surface/90 border border-border text-text-muted group-hover:text-text-off group-hover:border-cyan/60"
                }`}
              >
                {idx}
              </span>
              <span className="pointer-events-none absolute left-12 px-2.5 py-1 rounded bg-surface border border-border text-text-off font-mono text-[11px] whitespace-nowrap opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all shadow-lg">
                {chapter.label}
              </span>
            </button>
          );
        })}
      </div>
    </aside>
  );
}
