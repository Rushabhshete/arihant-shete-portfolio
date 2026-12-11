"use client";

import { useState, useEffect, useCallback } from "react";
import { ThemeToggle } from "./ThemeToggle";
import { Menu, X, Barcode } from "lucide-react";
import { nav, person } from "../../data/content";
import { scrollToSection } from "../lib/scroll";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>("hero");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: "-20% 0% -60% 0%", threshold: 0 }
    );

    nav.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleNavClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
      e.preventDefault();
      setIsOpen(false);
      scrollToSection(id);
    },
    []
  );

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-md transition-colors">
      <nav
        className="max-w-[1280px] mx-auto flex items-center justify-between h-16 px-4 md:px-6"
        aria-label="Main navigation"
      >
        <a
          href="#hero"
          onClick={(e) => handleNavClick(e, "hero")}
          className="flex items-center gap-2.5 min-h-[44px] focus-ring rounded-md pr-2"
          aria-label={`${person.shortName} Portfolio - home`}
        >
          <div className="w-9 h-9 rounded-sm border border-orange/30 bg-orange/10 flex items-center justify-center text-orange">
            <Barcode className="w-5 h-5" aria-hidden="true" />
          </div>
          <div>
            <div className="font-heading font-bold text-base md:text-lg tracking-tight text-text-off leading-none">
              {person.shortName}
            </div>
            <div className="font-mono text-[10px] uppercase tracking-wider text-text-muted mt-1 leading-none">
              Manufacturing · NPD
            </div>
          </div>
        </a>

        {/* Desktop navigation */}
        <div className="hidden lg:flex items-center gap-1">
          {nav.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleNavClick(e, item.id)}
                aria-current={isActive ? "page" : undefined}
                className={`px-3 py-2 min-h-[44px] inline-flex items-center rounded-md font-mono text-xs uppercase tracking-wider transition-colors focus-ring ${
                  isActive
                    ? "text-orange bg-orange/10 font-semibold"
                    : "text-text-muted hover:text-text-off hover:bg-surface/60"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            className="lg:hidden focus-ring w-11 h-11 rounded-md flex items-center justify-center text-text-off hover:bg-surface/60 border border-border/50"
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isOpen}
          >
            {isOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile navigation drawer */}
      <div
        className={`lg:hidden transition-all duration-300 overflow-hidden ${
          isOpen ? "max-h-[480px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="border-t border-border/50 bg-background/95 backdrop-blur-md py-3 px-4 space-y-1">
          {nav.map((item, idx) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleNavClick(e, item.id)}
                className={`flex items-center gap-3 px-4 min-h-[44px] rounded-lg text-sm font-body transition-colors focus-ring ${
                  isActive
                    ? "text-orange bg-orange/10 font-semibold"
                    : "text-text-muted hover:text-text-off hover:bg-surface/40"
                }`}
              >
                <span className="font-mono text-xs text-cyan/80">
                  0{idx}
                </span>
                <span>{item.label}</span>
              </a>
            );
          })}
        </div>
      </div>
    </header>
  );
}
