"use client";

import { ArrowDown, ImageIcon, Sparkles, Layers, Palette, ScanSearch, Map } from "lucide-react";

const SUMMARY_STEPS = [
  { label: "Input IR", icon: ImageIcon },
  { label: "SwinIR", icon: Sparkles },
  { label: "SegFormer", icon: Layers },
  { label: "Pix2PixHD", icon: Palette },
  { label: "Confidence", icon: ScanSearch },
  { label: "Generated RGB", icon: ImageIcon },
  { label: "Flood Mapping (Optional)", icon: Map, optional: true },
] as const;

export default function FloodPipelineSummary() {
  return (
    <div className="bg-[var(--color-brand-card)] rounded-xl border border-[var(--color-brand-border)] p-4">
      <p className="text-[10px] uppercase tracking-wider text-[var(--color-brand-text-secondary)] mb-3">
        Pipeline Summary
      </p>
      <div className="space-y-1">
        {SUMMARY_STEPS.map((step, index) => {
          const Icon = step.icon;
          const isLast = index === SUMMARY_STEPS.length - 1;

          return (
            <div key={step.label}>
              <div className="flex items-center gap-2.5 py-1">
                <span
                  className={`flex items-center justify-center w-6 h-6 rounded-md border border-[var(--color-brand-border)] ${
                    "optional" in step && step.optional
                      ? "bg-[var(--color-brand-primary)]/40"
                      : "bg-[var(--color-brand-primary)]"
                  }`}
                >
                  <Icon
                    className={`w-3 h-3 ${
                      "optional" in step && step.optional
                        ? "text-[var(--color-brand-text-secondary)]"
                        : "text-[var(--color-brand-accent)]"
                    }`}
                  />
                </span>
                <span
                  className={`text-xs ${
                    "optional" in step && step.optional
                      ? "text-[var(--color-brand-text-secondary)] italic"
                      : "text-[var(--color-brand-text-secondary)]"
                  }`}
                >
                  {step.label}
                </span>
              </div>
              {!isLast ? (
                <div className="flex justify-start pl-2.5 py-0.5">
                  <ArrowDown className="w-3 h-3 text-[var(--color-brand-accent)]/50 animate-pulse" />
                </div>
              ) : null}
            </div>
          );
        })}
      </div>
    </div>
  );
}
