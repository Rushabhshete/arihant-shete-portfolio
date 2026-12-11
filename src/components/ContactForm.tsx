"use client";

import { useActionState } from "react";
import { Send, CheckCircle2, AlertCircle } from "lucide-react";
import {
  submitContact,
  type ContactFormState,
} from "@/app/actions/contact";

const initialState: ContactFormState = {
  status: "idle",
  message: "",
};

export function ContactForm() {
  const [state, formAction, isPending] = useActionState(
    submitContact,
    initialState
  );

  return (
    <form
      action={formAction}
      noValidate
      className="relative rounded-2xl border border-border/70 bg-surface/80 backdrop-blur-md p-5 sm:p-6 space-y-4"
    >
      <div className="crop-marks" aria-hidden="true">
        <span className="crop-mark-tl" />
        <span className="crop-mark-tr" />
        <span className="crop-mark-bl" />
        <span className="crop-mark-br" />
      </div>

      <h3 className="font-heading font-bold text-lg sm:text-xl text-text-off">
        Send a message
      </h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="contact-name"
            className="block font-mono text-[11px] uppercase tracking-wider text-text-muted mb-1.5"
          >
            Name *
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            className="w-full min-h-[44px] px-3.5 rounded-lg border border-border bg-background/75 text-text-off font-body text-sm focus-ring"
            placeholder="Your name"
          />
          {state.fieldErrors?.name && (
            <p className="mt-1 font-mono text-[11px] text-orange">
              {state.fieldErrors.name}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block font-mono text-[11px] uppercase tracking-wider text-text-muted mb-1.5"
          >
            Email *
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            className="w-full min-h-[44px] px-3.5 rounded-lg border border-border bg-background/75 text-text-off font-body text-sm focus-ring"
            placeholder="you@company.com"
          />
          {state.fieldErrors?.email && (
            <p className="mt-1 font-mono text-[11px] text-orange">
              {state.fieldErrors.email}
            </p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-company"
          className="block font-mono text-[11px] uppercase tracking-wider text-text-muted mb-1.5"
        >
          Organization / Plant (optional)
        </label>
        <input
          id="contact-company"
          name="company"
          type="text"
          autoComplete="organization"
          className="w-full min-h-[44px] px-3.5 rounded-lg border border-border bg-background/75 text-text-off font-body text-sm focus-ring"
          placeholder="Company or team"
        />
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block font-mono text-[11px] uppercase tracking-wider text-text-muted mb-1.5"
        >
          Message *
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          required
          className="w-full p-3.5 rounded-lg border border-border bg-background/75 text-text-off font-body text-sm focus-ring resize-y"
          placeholder="Discuss manufacturing engineering, CAPEX optimization, or NPD roles..."
        />
        {state.fieldErrors?.message && (
          <p className="mt-1 font-mono text-[11px] text-orange">
            {state.fieldErrors.message}
          </p>
        )}
      </div>

      {state.status !== "idle" && (
        <div
          role="status"
          aria-live="polite"
          className={`flex items-start gap-2.5 p-3 rounded-lg border text-xs sm:text-sm font-body ${
            state.status === "success"
              ? "border-emerald-400/50 bg-emerald-400/10 text-emerald-300"
              : "border-orange/50 bg-orange/10 text-orange"
          }`}
        >
          {state.status === "success" ? (
            <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
          ) : (
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
          )}
          <span>{state.message}</span>
        </div>
      )}

      <button
        type="submit"
        disabled={isPending}
        className="focus-ring w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 min-h-[44px] bg-orange text-background font-body font-semibold rounded-lg hover:bg-orange/90 disabled:opacity-60 transition-all"
      >
        <Send className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
        <span>{isPending ? "Sending..." : "Send Message"}</span>
      </button>
    </form>
  );
}
