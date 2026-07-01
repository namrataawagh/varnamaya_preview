import { ReactNode } from "react";
import Image from "next/image";
import { CheckCircle, Loader2 } from "lucide-react";

interface PipelineStageCardProps {
  title: string;
  src?: string;
  hero?: boolean;
  status?: "idle" | "loading" | "done";
  extra?: ReactNode;
}

export default function PipelineStageCard({
  title,
  src,
  hero = false,
  status = "idle",
  extra,
}: PipelineStageCardProps) {
  return (
    <div className="flex gap-4 items-stretch">
      <div className="flex flex-col items-center pt-2">
        {status === "done" ? (
          <CheckCircle className="w-4 h-4 text-[var(--color-brand-success)] shrink-0" />
        ) : status === "loading" ? (
          <Loader2 className="w-4 h-4 text-[var(--color-brand-accent)] animate-spin shrink-0" />
        ) : (
          <div className="w-4 h-4 rounded-full border border-[var(--color-brand-border)] shrink-0" />
        )}
        <div className="w-px flex-1 bg-[var(--color-brand-border)] mt-2 min-h-[8px]" />
      </div>
      <div className="flex-1 pb-4 min-w-0">
        <div className="flex items-center justify-between gap-2 mb-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-brand-text-secondary)]">
            {title}
          </p>
          {extra}
        </div>
        <div
          className={`relative rounded-xl border border-[var(--color-brand-border)] bg-black/20 overflow-hidden ${
            hero ? "min-h-[200px]" : "min-h-[140px]"
          }`}
        >
          {src ? (
            <Image src={src} alt={title} fill className="object-contain p-3" />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center text-xs text-[var(--color-brand-text-secondary)]">
              {status === "loading" ? "Processing…" : "Awaiting pipeline run"}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
