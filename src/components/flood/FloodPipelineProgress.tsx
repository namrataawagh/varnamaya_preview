"use client";

import { Check } from "lucide-react";

const STAGES = [
  "Preprocessing",
  "Super Resolution (SwinIR)",
  "Semantic Segmentation (SegFormer)",
  "IR → RGB Translation (Pix2PixHD)",
  "Flood Analysis",
] as const;

interface FloodPipelineProgressProps {
  visible: boolean;
}

export default function FloodPipelineProgress({ visible }: FloodPipelineProgressProps) {
  if (!visible) return null;

  return (
    <div className="bg-[var(--color-brand-card)] rounded-xl border border-[var(--color-brand-border)] px-4 py-3 mb-4">
      <p className="text-[10px] uppercase tracking-wider text-[var(--color-brand-text-secondary)] mb-2">
        Pipeline Complete
      </p>
      <div className="flex flex-wrap gap-x-4 gap-y-2">
        {STAGES.map((stage) => (
          <div key={stage} className="flex items-center gap-1.5 text-xs text-[var(--color-brand-text-secondary)]">
            <span className="flex items-center justify-center w-4 h-4 rounded-full bg-[var(--color-brand-success)]/20">
              <Check className="w-2.5 h-2.5 text-[var(--color-brand-success)]" strokeWidth={3} />
            </span>
            <span>{stage}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
