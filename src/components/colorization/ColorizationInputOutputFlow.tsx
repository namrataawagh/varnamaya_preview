"use client";

import Image from "next/image";
import { ArrowDown, ArrowRight } from "lucide-react";

interface ColorizationInputOutputFlowProps {
  irSrc: string;
  rgbSrc: string;
}

export default function ColorizationInputOutputFlow({ irSrc, rgbSrc }: ColorizationInputOutputFlowProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-4 items-center">
      <div className="bg-[var(--color-brand-card)] rounded-xl border border-[var(--color-brand-border)] p-3 transition-transform hover:-translate-y-0.5 h-full flex flex-col">
        <p className="text-xs uppercase tracking-wider text-[var(--color-brand-text-secondary)] mb-2">Input IR Image</p>
        <div className="relative flex-1 min-h-[140px] rounded-lg border border-[var(--color-brand-border)] overflow-hidden bg-black/20">
          <Image src={irSrc} alt="Input IR" fill className="object-contain p-2 transition-opacity duration-500" />
        </div>
      </div>

      <div className="flex flex-col items-center justify-center py-2 md:py-0 text-center px-2">
        <ArrowDown className="w-4 h-4 text-[var(--color-brand-accent)] md:hidden" />
        <ArrowRight className="w-4 h-4 text-[var(--color-brand-accent)] hidden md:block" />
        <p className="text-[10px] uppercase tracking-wider text-[var(--color-brand-accent)] font-medium mt-1">
          AI Enhancement Pipeline
        </p>
        <ArrowDown className="w-4 h-4 text-[var(--color-brand-accent)] mt-1 md:hidden" />
        <ArrowRight className="w-4 h-4 text-[var(--color-brand-accent)] mt-1 hidden md:block" />
      </div>

      <div className="bg-[var(--color-brand-card)] rounded-xl border border-[var(--color-brand-border)] p-3 transition-transform hover:-translate-y-0.5 h-full flex flex-col">
        <p className="text-xs uppercase tracking-wider text-[var(--color-brand-text-secondary)] mb-2">
          Enhanced RGB Reconstruction
        </p>
        <div className="relative flex-1 min-h-[140px] rounded-lg border border-[var(--color-brand-border)] overflow-hidden bg-black/20">
          <Image src={rgbSrc} alt="Generated RGB" fill className="object-contain p-2 transition-opacity duration-500" />
        </div>
      </div>
    </div>
  );
}
