"use client";

import { useSyncExternalStore } from "react";
import { useTheme } from "./ThemeProvider";
import { Sun, Moon } from "lucide-react";

const emptySubscribe = () => () => {};

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={
        mounted && theme === "light"
          ? "Switch to dark theme"
          : "Switch to light theme"
      }
      className="focus-ring w-11 h-11 rounded-full border border-steel/50 bg-surface/60 backdrop-blur text-text-off flex items-center justify-center transition-all hover:bg-orange hover:text-background hover:border-orange active:scale-95"
    >
      {mounted ? (
        theme === "dark" ? (
          <Sun className="w-5 h-5" aria-hidden="true" />
        ) : (
          <Moon className="w-5 h-5" aria-hidden="true" />
        )
      ) : (
        <Sun className="w-5 h-5 opacity-60" aria-hidden="true" />
      )}
    </button>
  );
}
