"use client";

import { ArrowUp } from "lucide-react";
import { person } from "../../data/content";
import { scrollToSection } from "../lib/scroll";

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-border/60 bg-surface/60 backdrop-blur-sm py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[1280px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-center sm:text-left">
          <p className="font-heading font-bold text-sm text-text-off">
            {person.name}
          </p>
          <p className="font-mono text-[11px] text-text-muted mt-0.5">
            {person.storyTitle} · {person.location}
          </p>
        </div>

        {/* Back-to-top conveyor button */}
        <button
          type="button"
          onClick={() => scrollToSection("hero")}
          aria-label="Back to top of production line"
          className="group focus-ring inline-flex items-center gap-3 px-4 min-h-[44px] rounded-full border border-border bg-background/70 hover:border-orange transition-colors"
        >
          <span className="relative w-8 h-1.5 rounded-full bg-steel/60 overflow-hidden" aria-hidden="true">
            <span className="absolute left-0 top-0 h-full w-3 rounded-full bg-orange group-hover:translate-x-5 transition-transform duration-500" />
          </span>
          <span className="font-mono text-xs uppercase tracking-wider text-text-off">
            Back to Top
          </span>
          <ArrowUp
            className="w-4 h-4 text-orange group-hover:-translate-y-0.5 transition-transform"
            strokeWidth={1.5}
            aria-hidden="true"
          />
        </button>
      </div>
    </footer>
  );
}
