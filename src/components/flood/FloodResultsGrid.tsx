"use client";

import Image from "next/image";
import type { FloodAnalysisResult } from "@/lib/floodExport";
import FloodPipelineProgress from "./FloodPipelineProgress";
import FloodProcessingSteps from "./FloodProcessingSteps";
import LegendDot from "./LegendDot";

interface FloodResultsGridProps {
  results: FloodAnalysisResult | null;
  processing: boolean;
  processingStep: number;
  overlayOpacity: number;
  hasFiles: boolean;
}

function Panel({
  title,
  src,
  emptyMessage,
  loading,
  children,
  legend,
}: {
  title: string;
  src?: string;
  emptyMessage: string;
  loading?: boolean;
  children?: React.ReactNode;
  legend?: React.ReactNode;
}) {
  return (
    <div>
      <p className="text-xs uppercase tracking-wider text-[var(--color-brand-text-secondary)] mb-2">{title}</p>
      <div className="relative min-h-[160px] rounded-xl border border-[var(--color-brand-border)] overflow-hidden bg-black/20">
        {src && !loading ? (
          <Image src={src} alt={title} fill className="object-cover" />
        ) : children && !loading ? (
          children
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-xs text-[var(--color-brand-text-secondary)] p-4 text-center">
            {loading ? "Processing…" : emptyMessage}
          </div>
        )}
      </div>
      {legend ? <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1">{legend}</div> : null}
    </div>
  );
}

function ChangeDetectionView({ preRgb, postRgb }: { preRgb: string; postRgb: string }) {
  return (
    <div className="absolute inset-0">
      <Image src={postRgb} alt="Post RGB base" fill className="object-cover" />
      <Image src={preRgb} alt="Pre RGB difference" fill className="object-cover mix-blend-difference opacity-90" />
      <div className="absolute inset-0 bg-gradient-to-br from-red-500/20 via-transparent to-cyan-500/20 pointer-events-none" />
    </div>
  );
}

export default function FloodResultsGrid({
  results,
  processing,
  processingStep,
  overlayOpacity,
  hasFiles,
}: FloodResultsGridProps) {
  const opacityStyle = { opacity: overlayOpacity / 100 };

  const emptyBeforeUpload = "Upload pre and post IR satellite images to begin flood analysis.";
  const emptyBeforeResults = "Flood analysis results will appear here after processing.";
  const emptyMessage = hasFiles ? emptyBeforeResults : emptyBeforeUpload;

  if (processing) {
    return <FloodProcessingSteps activeStep={processingStep} />;
  }

  if (!results) {
    return (
      <div className="flex items-center justify-center min-h-[280px] rounded-xl border border-dashed border-[var(--color-brand-border)] bg-[var(--color-brand-card)]/50 p-8">
        <p className="text-sm text-[var(--color-brand-text-secondary)] text-center max-w-sm">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <FloodPipelineProgress visible />

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <Panel title="Generated RGB" src={results.post_rgb} emptyMessage={emptyMessage} />

        <Panel title="Semantic Mask" src={results.semantic_mask} emptyMessage={emptyMessage} />

        <Panel title="Change Detection" emptyMessage={emptyMessage}>
          <ChangeDetectionView preRgb={results.pre_rgb} postRgb={results.post_rgb} />
        </Panel>

        <div>
          <p className="text-xs uppercase tracking-wider text-[var(--color-brand-text-secondary)] mb-2">
            Flood Overlay
          </p>
          <div className="relative min-h-[160px] rounded-xl border border-[var(--color-brand-border)] overflow-hidden bg-black/20">
            <Image src={results.post_rgb} alt="Flood overlay base" fill className="object-cover" />
            <div className="absolute inset-0 bg-blue-500/40 pointer-events-none" style={opacityStyle} />
          </div>
          <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1">
            <LegendDot color="bg-blue-500" label="Newly Detected Water" />
            <LegendDot color="bg-gray-400" label="Unchanged" />
            <LegendDot color="bg-red-500" label="Low Confidence Flood Region" />
            <LegendDot color="bg-gray-800" label="No Data" />
          </div>
        </div>

        <div className="sm:col-span-2 lg:col-span-1">
          <Panel title="Confidence Map" src={results.confidence_map} emptyMessage={emptyMessage} />
          <div className="mt-3 space-y-2">
            <p className="text-[10px] text-[var(--color-brand-text-secondary)]">
              Red regions indicate lower confidence predictions.
            </p>
            <div className="flex flex-wrap gap-x-3 gap-y-1">
              <LegendDot color="bg-emerald-500" label="High Confidence" />
              <LegendDot color="bg-yellow-500" label="Medium Confidence" />
              <LegendDot color="bg-red-500" label="Low Confidence" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
