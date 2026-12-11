"use client";

import { useState } from "react";
import { ArrowUpRight, Languages } from "lucide-react";
import { skillGroups, roles, person } from "../../data/content";
import { scrollToSection } from "../lib/scroll";
import { SkillCluster } from "./SkillCluster";

export function CapabilityMap() {
  const [selectedId, setSelectedId] = useState<string>(skillGroups[0].id);
  const selectedGroup =
    skillGroups.find((g) => g.id === selectedId) ?? skillGroups[0];

  const matchingRoles = roles.filter((r) =>
    selectedGroup.chapters.includes(r.chapter)
  );

  return (
    <section
      id="capabilities"
      className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8 border-t border-border/40"
      aria-labelledby="capabilities-heading"
    >
      <div className="max-w-[1280px] mx-auto space-y-10">
        {/* Section Header */}
        <header className="max-w-3xl space-y-3">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-cyan/40 bg-cyan/10 text-cyan font-mono text-xs font-bold uppercase tracking-wider">
            Capability Map · Engineering Matrix
          </span>
          <h2
            id="capabilities-heading"
            className="font-heading font-bold text-text-off tracking-tight leading-tight text-[clamp(1.75rem,3.5vw,2.75rem)]"
          >
            Skills forged on the shop floor &amp; scaled across plants
          </h2>
          <p className="font-body text-text-muted text-sm sm:text-base">
            Select any capability cluster to trace where it was deployed across the three chapters.
          </p>
        </header>

        {/* Interactive Story Context Banner */}
        <div
          className="rounded-2xl border border-cyan/35 bg-surface/80 backdrop-blur-md p-5 sm:p-6"
          aria-live="polite"
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div>
              <div className="font-mono text-[10px] uppercase tracking-widest text-orange">
                Active Cluster · Story Trace
              </div>
              <h3 className="font-heading font-bold text-lg sm:text-xl text-text-off mt-1">
                {selectedGroup.name}
              </h3>
            </div>

            <div className="flex flex-wrap gap-2">
              {matchingRoles.map((role) => (
                <button
                  key={role.id}
                  type="button"
                  onClick={() => scrollToSection(`chapter-${role.chapter}`)}
                  className="focus-ring inline-flex items-center gap-2 px-3.5 min-h-[44px] rounded-lg border border-border bg-background/70 hover:border-orange text-left transition-colors"
                >
                  <div>
                    <div className="font-mono text-[10px] text-cyan uppercase">
                      Chapter 0{role.chapter} · {role.chapterTitle}
                    </div>
                    <div className="font-body text-xs font-semibold text-text-off">
                      {role.company}
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-orange shrink-0" aria-hidden="true" />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* 6 Interactive Skill Clusters Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {skillGroups.map((group) => (
            <SkillCluster
              key={group.id}
              group={group}
              isSelected={group.id === selectedGroup.id}
              onSelect={() => setSelectedId(group.id)}
            />
          ))}
        </div>

        {/* Spoken Languages Strip */}
        <div className="rounded-xl border border-border/60 bg-surface/60 p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <Languages className="w-5 h-5 text-cyan" strokeWidth={1.5} aria-hidden="true" />
            <span className="font-mono text-xs uppercase tracking-wider text-text-off font-semibold">
              Shop-Floor &amp; Leadership Languages
            </span>
          </div>
          <div className="flex flex-wrap gap-2" aria-label="Languages spoken">
            {person.languages.map((lang) => (
              <span
                key={lang}
                className="px-3 py-1.5 rounded-full border border-border bg-background/70 font-mono text-xs text-text-off"
              >
                {lang}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
