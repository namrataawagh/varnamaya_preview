"use client";

import Image from "next/image";

const VALIDATION_ITEMS = [
  { title: "Input IR", srcKey: "ir" as const, check: "No hallucinations" },
  { title: "Enhanced RGB Reconstruction", srcKey: "rgb" as const, check: "Sharper edges" },
  { title: "Semantic Land-Cover Map", srcKey: "mask" as const, check: "Semantic consistency" },
  { title: "Pixel Confidence Estimation", srcKey: "confidence" as const, check: "Uncertainty flagged" },
] as const;

interface ColorizationVisualValidationProps {
  ir: string;
  rgb: string;
  mask: string;
  confidence: string;
}

export default function ColorizationVisualValidation({ ir, rgb, mask, confidence }: ColorizationVisualValidationProps) {
  const sources = { ir, rgb, mask, confidence };

  return (
    <div className="bg-[var(--color-brand-card)] rounded-xl border border-[var(--color-brand-border)] p-4">
      <h3 className="text-sm font-semibold mb-1">Visual Validation</h3>
      <p className="text-xs text-[var(--color-brand-text-secondary)] mb-4">
        Inspect outputs for hallucinations, semantic consistency, and edge fidelity.
      </p>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {VALIDATION_ITEMS.map((item) => (
          <div key={item.title} className="flex flex-col h-full">
            <p className="text-[10px] uppercase tracking-wider text-[var(--color-brand-text-secondary)] mb-1.5 truncate">
              {item.title}
            </p>
            <div className="relative flex-1 min-h-[120px] rounded-lg border border-[var(--color-brand-border)] overflow-hidden bg-black/20">
              <Image src={sources[item.srcKey]} alt={item.title} fill className="object-contain p-1" />
            </div>
            <p className="text-[10px] text-[var(--color-brand-accent)] mt-1.5">{item.check}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
