import { Award, GraduationCap, ShieldCheck } from "lucide-react";
import { awards, education, certifications } from "../../data/content";
import { CertBadge } from "./CertBadge";
import { AchievementCard } from "./AchievementCard";

export function RecognitionSection() {
  return (
    <section
      id="recognition"
      className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8 border-t border-border/40"
      aria-labelledby="recognition-heading"
    >
      <div className="max-w-[1280px] mx-auto space-y-14">
        {/* Section Header */}
        <header className="max-w-3xl space-y-3">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-orange/40 bg-orange/10 text-orange font-mono text-xs font-bold uppercase tracking-wider">
            Recognition · Credentials
          </span>
          <h2
            id="recognition-heading"
            className="font-heading font-bold text-text-off tracking-tight leading-tight text-[clamp(1.75rem,3.5vw,2.75rem)]"
          >
            Awards, Education &amp; Six Sigma Mastery
          </h2>
        </header>

        {/* Awards Grid */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <Award className="w-5 h-5 text-orange" strokeWidth={1.5} aria-hidden="true" />
            <h3 className="font-heading font-bold text-xl text-text-off">
              Honors &amp; Plant Recognition
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {awards.map((award) => (
              <AchievementCard
                key={award.id}
                title={award.title}
                year={award.year}
                detail={award.detail}
              />
            ))}
          </div>
        </div>

        {/* Education & Certifications Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Education + Six Sigma Bell Curve */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center gap-2">
              <GraduationCap className="w-5 h-5 text-cyan" strokeWidth={1.5} aria-hidden="true" />
              <h3 className="font-heading font-bold text-xl text-text-off">
                Academic Foundation
              </h3>
            </div>

            <div className="space-y-4">
              {education.map((edu) => (
                <article
                  key={edu.degree}
                  className="relative rounded-2xl border border-border/70 bg-surface/75 backdrop-blur-sm p-5"
                >
                  <div className="crop-marks" aria-hidden="true">
                    <span className="crop-mark-tl" />
                    <span className="crop-mark-tr" />
                    <span className="crop-mark-bl" />
                    <span className="crop-mark-br" />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                    <span className="font-mono text-xs font-bold text-cyan">
                      {edu.start} – {edu.end}
                    </span>
                    {edu.note && (
                      <span className="px-2.5 py-0.5 rounded-full border border-orange/40 bg-orange/10 font-mono text-[10px] text-orange">
                        {edu.note}
                      </span>
                    )}
                  </div>
                  <h4 className="font-heading font-bold text-base sm:text-lg text-text-off">
                    {edu.degree} · {edu.field}
                  </h4>
                  <p className="font-body text-sm text-text-muted mt-1">
                    {edu.institution}
                  </p>
                </article>
              ))}
            </div>

            {/* Six Sigma Bell Curve 1.5px SVG Illustration */}
            <div className="rounded-2xl border border-border/60 bg-surface/60 p-4 sm:p-5">
              <div className="flex items-center justify-between mb-2">
                <span className="font-mono text-[10px] uppercase tracking-widest text-cyan">
                  Six Sigma Capability Distribution
                </span>
                <span className="font-mono text-[10px] text-orange">
                  ±6σ · 3.4 DPMO
                </span>
              </div>
              <svg
                viewBox="0 0 400 120"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-full h-auto"
                aria-hidden="true"
              >
                <line x1="20" y1="98" x2="380" y2="98" stroke="#2A3A4F" strokeWidth="1.5" />
                <line x1="200" y1="16" x2="200" y2="98" stroke="#2DD4FF" strokeWidth="1.5" strokeDasharray="4 3" />
                <path
                  d="M28 96 C90 96, 130 22, 200 22 C270 22, 310 96, 372 96"
                  stroke="#FF6A13"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
                <text x="58" y="112" fill="#94A3B8" fontSize="9" fontFamily="monospace">-3σ</text>
                <text x="194" y="112" fill="#2DD4FF" fontSize="9" fontFamily="monospace">μ</text>
                <text x="330" y="112" fill="#94A3B8" fontSize="9" fontFamily="monospace">+3σ</text>
              </svg>
            </div>
          </div>

          {/* Certifications Vertical Timeline */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-orange" strokeWidth={1.5} aria-hidden="true" />
              <h3 className="font-heading font-bold text-xl text-text-off">
                Lean Six Sigma Certifications
              </h3>
            </div>

            <ol aria-label="Lean Six Sigma certification timeline">
              {certifications.map((cert, idx) => (
                <CertBadge key={cert.name} cert={cert} index={idx} />
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
