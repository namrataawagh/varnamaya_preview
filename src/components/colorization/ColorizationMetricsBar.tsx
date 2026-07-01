"use client";

import { Info } from "lucide-react";
import type { AnalysisResults } from "@/lib/pipelineImages";

const INFERENCE_STATS = [
  { label: "Tile Resolution", value: "512×512" },
  { label: "Inference Time", value: "1.24 s" },
  { label: "GPU", value: "RTX 4090" },
  { label: "Framework", value: "PyTorch" },
  { label: "Model Size", value: "842 MB" },
] as const;

interface ColorizationMetricsBarProps {
  results: AnalysisResults | null;
}

export default function ColorizationMetricsBar({ results }: ColorizationMetricsBarProps) {
  if (!results) return null;

  const confidencePct = Math.round(results.overallConfidence * 100);

  return (
    <div className="bg-[var(--color-brand-card)] rounded-xl border border-[var(--color-brand-border)] p-4 space-y-4">
      <div className="grid sm:grid-cols-2 gap-4 text-sm">
        <div>
          <p className="text-[10px] uppercase tracking-wider text-[var(--color-brand-text-secondary)]">
            Inference Time
          </p>
          <p className="text-2xl font-bold font-mono mt-1">{results.metrics.time} sec</p>
        </div>
        <div>
          <div className="flex items-center gap-1.5">
            <p className="text-[10px] uppercase tracking-wider text-[var(--color-brand-text-secondary)]">
              Average Pixel Confidence
            </p>
            <span className="relative group">
              <Info className="w-3 h-3 text-[var(--color-brand-text-secondary)] cursor-help" />
              <span className="pointer-events-none absolute bottom-full right-0 mb-2 w-56 rounded-lg border border-[var(--color-brand-border)] bg-[var(--color-brand-card)] p-2 text-[10px] text-[var(--color-brand-text-secondary)] opacity-0 group-hover:opacity-100 transition-opacity z-10 shadow-lg">
                Confidence is computed using uncertainty estimation during inference.
              </span>
            </span>
          </div>
          <p className="text-2xl font-bold font-mono mt-1 text-[var(--color-brand-accent)]">{confidencePct}%</p>
          <p className="text-[10px] text-[var(--color-brand-text-secondary)] mt-1">
            Higher values indicate greater model certainty.
          </p>
        </div>
      </div>

      <div>
        <p className="text-[10px] uppercase tracking-wider text-[var(--color-brand-text-secondary)] mb-3">
          Inference Statistics
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {INFERENCE_STATS.map((stat) => (
            <div
              key={stat.label}
              className="p-3 rounded-lg border border-[var(--color-brand-border)] bg-[var(--color-brand-primary)]/50"
            >
              <p className="text-[10px] text-[var(--color-brand-text-secondary)]">{stat.label}</p>
              <p className="text-sm font-mono font-medium mt-0.5">{stat.value}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
