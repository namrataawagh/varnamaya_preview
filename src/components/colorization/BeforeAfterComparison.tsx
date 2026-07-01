"use client";

import { useState } from "react";
import Image from "next/image";
import ReactCompareImage from "react-compare-image";

type ViewMode = "before" | "after" | "comparison";

interface BeforeAfterComparisonProps {
  irSrc: string;
  rgbSrc: string;
}

export default function BeforeAfterComparison({ irSrc, rgbSrc }: BeforeAfterComparisonProps) {
  const [mode, setMode] = useState<ViewMode>("comparison");

  const modes: { id: ViewMode; label: string }[] = [
    { id: "before", label: "Before" },
    { id: "after", label: "After" },
    { id: "comparison", label: "Comparison" },
  ];

  return (
    <div className="bg-[var(--color-brand-card)] rounded-xl border border-[var(--color-brand-border)] p-4 transition-transform hover:-translate-y-0.5">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
        <p className="text-xs uppercase tracking-wider text-[var(--color-brand-text-secondary)]">
          Before / After Comparison
        </p>
        <div className="flex gap-1 p-0.5 rounded-lg border border-[var(--color-brand-border)] bg-[var(--color-brand-primary)]">
          {modes.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setMode(m.id)}
              className={`px-3 py-1 rounded-md text-xs font-medium transition-colors ${
                mode === m.id
                  ? "bg-[var(--color-brand-accent)] text-[var(--color-brand-primary)]"
                  : "text-[var(--color-brand-text-secondary)] hover:text-[var(--color-brand-text-primary)]"
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>
      </div>
      <div className="relative min-h-[220px] rounded-xl border border-[var(--color-brand-border)] overflow-hidden bg-black/20">
        {mode === "comparison" ? (
          <ReactCompareImage leftImage={irSrc} rightImage={rgbSrc} sliderLineColor="#9BFF3A" />
        ) : (
          <Image
            src={mode === "before" ? irSrc : rgbSrc}
            alt={mode === "before" ? "Raw IR" : "Generated RGB"}
            fill
            className="object-contain p-2 transition-opacity duration-500"
          />
        )}
      </div>
      <div className="flex justify-between mt-2 text-[10px] text-[var(--color-brand-text-secondary)]">
        <span>Raw IR</span>
        <span>Enhanced RGB Reconstruction</span>
      </div>
    </div>
  );
}
