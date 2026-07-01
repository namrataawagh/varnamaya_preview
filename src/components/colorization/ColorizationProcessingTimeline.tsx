"use client";

import { ArrowDown, Check, Loader2 } from "lucide-react";

const STEPS = [
  "Loading IR Image",
  "Preprocessing",
  "Running SwinIR",
  "Generating Semantic Mask",
  "Running Pix2PixHD",
  "Computing Confidence",
  "Done",
] as const;

interface ColorizationProcessingTimelineProps {
  activeStep: number;
}

export default function ColorizationProcessingTimeline({ activeStep }: ColorizationProcessingTimelineProps) {
  return (
    <div className="bg-[var(--color-brand-card)] rounded-xl border border-[var(--color-brand-border)] p-5 space-y-1">
      <p className="text-[10px] uppercase tracking-wider text-[var(--color-brand-text-secondary)] mb-3">
        Processing Pipeline
      </p>
      {STEPS.map((step, index) => {
        const isDone = index < activeStep;
        const isActive = index === activeStep;
        const isLast = index === STEPS.length - 1;

        return (
          <div key={step}>
            <div
              className={`flex items-center gap-3 py-2 px-2 rounded-lg transition-all duration-300 ${
                isActive ? "bg-[var(--color-brand-accent)]/10 border border-[var(--color-brand-accent)]/30" : ""
              } ${isActive && !isDone ? "animate-pulse" : ""}`}
            >
              <span className="flex items-center justify-center w-5 h-5 shrink-0">
                {isDone ? (
                  <Check className="w-4 h-4 text-[var(--color-brand-success)]" strokeWidth={2.5} />
                ) : isActive ? (
                  <Loader2 className="w-4 h-4 text-[var(--color-brand-accent)] animate-spin" />
                ) : (
                  <span className="w-2 h-2 rounded-full bg-[var(--color-brand-border)]" />
                )}
              </span>
              <span
                className={`text-sm transition-colors ${
                  isDone
                    ? "text-[var(--color-brand-success)]"
                    : isActive
                      ? "text-[var(--color-brand-accent)] font-medium"
                      : "text-[var(--color-brand-text-secondary)]"
                }`}
              >
                Step {index + 1}: {step}
              </span>
            </div>
            {!isLast ? (
              <div className="flex justify-start pl-4 py-0.5">
                <ArrowDown className="w-3 h-3 text-[var(--color-brand-border)]" />
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
