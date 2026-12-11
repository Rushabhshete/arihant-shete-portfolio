"use client";

import { useState } from "react";

interface FloorLayoutCompareProps {
  areaDisplay: string;
}

export function FloorLayoutCompare({ areaDisplay }: FloorLayoutCompareProps) {
  const [mode, setMode] = useState<"before" | "after">("after");
  const isAfter = mode === "after";

  return (
    <div className="rounded-xl border border-steel/40 bg-background/65 p-3 sm:p-4">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <span className="font-mono text-[10px] uppercase tracking-widest text-text-muted">
          Plant Layout Re-engineering
        </span>
        <div
          className="inline-flex rounded-lg border border-border bg-surface p-0.5"
          role="group"
          aria-label="Toggle before and after floor layout"
        >
          <button
            type="button"
            onClick={() => setMode("before")}
            className={`px-3 min-h-[36px] rounded-md font-mono text-[11px] uppercase transition-colors focus-ring ${
              !isAfter
                ? "bg-orange text-background font-bold"
                : "text-text-muted hover:text-text-off"
            }`}
          >
            Before
          </button>
          <button
            type="button"
            onClick={() => setMode("after")}
            className={`px-3 min-h-[36px] rounded-md font-mono text-[11px] uppercase transition-colors focus-ring ${
              isAfter
                ? "bg-cyan text-background font-bold"
                : "text-text-muted hover:text-text-off"
            }`}
          >
            After ({areaDisplay} saved)
          </button>
        </div>
      </div>

      <svg
        viewBox="0 0 420 150"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto"
        role="img"
        aria-label={
          isAfter
            ? `After layout optimization: compact cells with ${areaDisplay} floor area reclaimed`
            : "Before layout optimization: dispersed workstations with excess travel"
        }
      >
        {/* Outer bay */}
        <rect
          x="8"
          y="8"
          width="404"
          height="134"
          rx="6"
          stroke="#2A3A4F"
          strokeWidth="1.5"
        />

        {/* Reclaimed 650 sq m zone */}
        <rect
          x="260"
          y="18"
          width="142"
          height="114"
          rx="4"
          stroke={isAfter ? "#2DD4FF" : "#2A3A4F"}
          strokeWidth="1.5"
          strokeDasharray="4 3"
          fill={isAfter ? "#2DD4FF" : "transparent"}
          fillOpacity={isAfter ? 0.12 : 0}
          className="transition-all duration-500"
        />
        {isAfter && (
          <text
            x="331"
            y="78"
            textAnchor="middle"
            fill="#2DD4FF"
            fontSize="10"
            fontFamily="monospace"
            fontWeight="700"
          >
            +{areaDisplay} RECLAIMED
          </text>
        )}

        {/* Workstations that compact on "after" */}
        {[0, 1, 2, 3].map((idx) => {
          const xBefore = 24 + idx * 92;
          const yBefore = idx % 2 === 0 ? 24 : 84;
          const xAfter = 24 + idx * 54;
          const yAfter = 46;

          return (
            <rect
              key={idx}
              x={isAfter ? xAfter : xBefore}
              y={isAfter ? yAfter : yBefore}
              width={isAfter ? 44 : 66}
              height={isAfter ? 56 : 42}
              rx="4"
              stroke={isAfter ? "#2DD4FF" : "#FF6A13"}
              strokeWidth="1.5"
              fill="#121923"
              className="transition-all duration-500"
            />
          );
        })}

        {/* Material flow line */}
        <path
          d={
            isAfter
              ? "M46 74 H208"
              : "M57 45 L149 105 L241 45 L333 105"
          }
          stroke={isAfter ? "#2DD4FF" : "#FF6A13"}
          strokeWidth="1.5"
          strokeDasharray="4 3"
          className="transition-all duration-500"
        />
      </svg>
    </div>
  );
}
