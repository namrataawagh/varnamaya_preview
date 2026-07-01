"use client";

import { ScanSearch, Layers, Sparkles } from "lucide-react";

const COMPONENTS = [
  {
    icon: Sparkles,
    title: "Super Resolution",
    subtitle: "Powered by SwinIR",
  },
  {
    icon: Layers,
    title: "Semantic Guidance",
    subtitle: "Powered by SegFormer",
  },
  {
    icon: ScanSearch,
    title: "Confidence Estimation",
    subtitle: "Pixel-level uncertainty calibration",
  },
] as const;

export default function PipelineComponentCards() {
  return (
    <div className="bg-[var(--color-brand-card)] p-6 rounded-xl border border-[var(--color-brand-border)]">
      <h3 className="font-heading font-bold mb-4">Pipeline Components</h3>
      <div className="space-y-3">
        {COMPONENTS.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className="flex items-start gap-3 p-3 rounded-lg border border-[var(--color-brand-border)] bg-[var(--color-brand-primary)]/60"
            >
              <span className="flex items-center justify-center w-8 h-8 rounded-md border border-[var(--color-brand-border)] bg-[var(--color-brand-card)] shrink-0">
                <Icon className="w-4 h-4 text-[var(--color-brand-accent)]" />
              </span>
              <div>
                <p className="text-sm font-medium">{item.title}</p>
                <p className="text-xs text-[var(--color-brand-text-secondary)] mt-0.5">{item.subtitle}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
