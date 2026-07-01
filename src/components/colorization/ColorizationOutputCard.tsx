"use client";

import { ReactNode } from "react";
import Image from "next/image";
import { Download } from "lucide-react";

interface ColorizationOutputCardProps {
  title: string;
  description: string;
  src: string;
  downloadLabel: string;
  onDownload: () => void;
  footer?: ReactNode;
  className?: string;
}

export default function ColorizationOutputCard({
  title,
  description,
  src,
  downloadLabel,
  onDownload,
  footer,
  className = "",
}: ColorizationOutputCardProps) {
  return (
    <div
      className={`bg-[var(--color-brand-card)] rounded-xl border border-[var(--color-brand-border)] p-4 flex flex-col h-full transition-transform hover:-translate-y-0.5 ${className}`}
    >
      <h4 className="text-sm font-semibold mb-1">{title}</h4>
      <p className="text-xs text-[var(--color-brand-text-secondary)] mb-3 min-h-[2.5rem]">{description}</p>
      <div className="relative flex-1 min-h-[160px] rounded-lg border border-[var(--color-brand-border)] overflow-hidden bg-black/20 mb-3">
        <Image src={src} alt={title} fill className="object-contain p-2 transition-opacity duration-500" />
      </div>
      {footer}
      <button
        type="button"
        onClick={onDownload}
        className="inline-flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-lg border border-[var(--color-brand-accent)]/40 text-sm font-medium text-[var(--color-brand-accent)] hover:bg-[var(--color-brand-accent)]/10 hover:shadow-[0_0_12px_rgba(155,255,58,0.25)] transition-all"
      >
        <Download className="w-4 h-4" />
        {downloadLabel}
      </button>
    </div>
  );
}
