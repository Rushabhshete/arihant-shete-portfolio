"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { Mail, MapPin, Download, ExternalLink } from "lucide-react";
import { person, PLACEHOLDER } from "../../data/content";
import { ContactForm } from "./ContactForm";
import { WebGLWrapper } from "./scenes/WebGLWrapper";
import { ConnectorMateFallback } from "./scenes/ConnectorMateFallback";

const ConnectorMateScene = dynamic(
  () => import("./scenes/ConnectorMateScene"),
  {
    ssr: false,
    loading: () => <ConnectorMateFallback />,
  }
);

export function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [mated, setMated] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setMated(true);
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const hasLinkedIn = person.linkedin !== PLACEHOLDER;

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8 border-t border-border/40"
      aria-labelledby="contact-heading"
    >
      <div className="max-w-[1280px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Direct Channels + Mating 3D Connector */}
          <div className="lg:col-span-5 space-y-6">
            <header className="space-y-3">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-orange/40 bg-orange/10 text-orange font-mono text-xs font-bold uppercase tracking-wider">
                Closing · Connect
              </span>
              <h2
                id="contact-heading"
                className="font-heading font-bold text-text-off tracking-tight leading-tight text-[clamp(1.75rem,3.5vw,2.75rem)]"
              >
                Let&apos;s build the next line together
              </h2>
              <p className="font-body text-text-muted text-sm sm:text-base">
                Open to Senior Manufacturing, Industrial Engineering, CAPEX, and NPD leadership conversations.
              </p>
            </header>

            {/* 3D Mating Connector */}
            <div className="relative rounded-2xl border border-border/70 bg-surface/75 backdrop-blur-md p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="font-mono text-[10px] uppercase tracking-widest text-cyan">
                  3D Closing · Connector Mate
                </span>
                <span
                  className={`font-mono text-[10px] uppercase font-bold ${
                    mated ? "text-emerald-400" : "text-orange"
                  }`}
                >
                  {mated ? "LOCKED & MATED" : "ALIGNING..."}
                </span>
              </div>
              <div className="h-[190px] w-full rounded-xl border border-steel/30 bg-background/60 overflow-hidden">
                <WebGLWrapper
                  fallback={<ConnectorMateFallback />}
                  label="3D rotating connector plug mating animation"
                >
                  <ConnectorMateScene mated={mated} />
                </WebGLWrapper>
              </div>
            </div>

            {/* Contact Details (no phone number shown publicly) */}
            <div className="space-y-3">
              <a
                href={`mailto:${person.email}`}
                className="focus-ring flex items-center gap-3 p-3.5 min-h-[44px] rounded-xl border border-border/70 bg-surface/70 hover:border-orange/60 transition-colors"
              >
                <Mail className="w-5 h-5 text-orange shrink-0" strokeWidth={1.5} aria-hidden="true" />
                <div>
                  <div className="font-mono text-[10px] uppercase text-text-muted">
                    Email
                  </div>
                  <div className="font-body text-sm font-semibold text-text-off break-all">
                    {person.email}
                  </div>
                </div>
              </a>

              <div className="flex items-center gap-3 p-3.5 rounded-xl border border-border/70 bg-surface/70">
                <MapPin className="w-5 h-5 text-cyan shrink-0" strokeWidth={1.5} aria-hidden="true" />
                <div>
                  <div className="font-mono text-[10px] uppercase text-text-muted">
                    Location
                  </div>
                  <div className="font-body text-sm font-semibold text-text-off">
                    {person.location}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <a
                  href={person.resumePdf}
                  download
                  className="focus-ring flex-1 inline-flex items-center justify-center gap-2 px-4 min-h-[44px] rounded-xl border border-border bg-surface/70 hover:border-cyan text-text-off font-body text-sm font-semibold transition-colors"
                >
                  <Download className="w-4 h-4 text-cyan" strokeWidth={1.5} aria-hidden="true" />
                  <span>Resume PDF</span>
                </a>

                {hasLinkedIn ? (
                  <a
                    href={person.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="focus-ring flex-1 inline-flex items-center justify-center gap-2 px-4 min-h-[44px] rounded-xl border border-border bg-surface/70 hover:border-cyan text-text-off font-body text-sm font-semibold transition-colors"
                  >
                    <ExternalLink className="w-4 h-4 text-cyan" strokeWidth={1.5} aria-hidden="true" />
                    <span>LinkedIn</span>
                  </a>
                ) : (
                  <div className="flex-1 inline-flex items-center justify-center gap-2 px-4 min-h-[44px] rounded-xl border border-dashed border-orange/50 bg-orange/5 text-orange font-mono text-xs">
                    <ExternalLink className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                    <span>LinkedIn: {PLACEHOLDER}</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right: Validated Contact Form */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
