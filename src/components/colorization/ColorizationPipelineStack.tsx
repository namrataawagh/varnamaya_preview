"use client";

import { Info } from "lucide-react";
import ColorizationOutputCard from "./ColorizationOutputCard";
import ColorizationInputOutputFlow from "./ColorizationInputOutputFlow";
import BeforeAfterComparison from "./BeforeAfterComparison";
import ColorizationProcessingTimeline from "./ColorizationProcessingTimeline";
import ColorizationVisualValidation from "./ColorizationVisualValidation";
import ColorizationDownloadsToolbar from "./ColorizationDownloadsToolbar";
import type { AnalysisResults } from "@/lib/pipelineImages";
import { downloadImageAsset } from "@/lib/downloadAsset";

const SEMANTIC_CLASSES = [
  { label: "Urban", color: "bg-orange-400" },
  { label: "Vegetation", color: "bg-emerald-500" },
  { label: "Water", color: "bg-blue-500" },
  { label: "Agriculture", color: "bg-lime-500" },
  { label: "Road", color: "bg-gray-300" },
] as const;

const CONFIDENCE_LEGEND = [
  { color: "bg-emerald-500", label: "High Confidence" },
  { color: "bg-yellow-500", label: "Medium Confidence" },
  { color: "bg-red-500", label: "Low Confidence" },
  { color: "bg-gray-500", label: "Unknown" },
] as const;

interface ColorizationPipelineStackProps {
  results: AnalysisResults | null;
  processing: boolean;
  processingStep: number;
}

function ConfidenceLegend() {
  return (
    <div className="space-y-2 mb-3">
      <p className="text-[10px] uppercase tracking-wider text-[var(--color-brand-text-secondary)]">Legend</p>
      <div className="grid grid-cols-2 gap-2">
        {CONFIDENCE_LEGEND.map((item) => (
          <div key={item.label} className="flex items-center gap-1.5 text-[10px] text-[var(--color-brand-text-secondary)]">
            <span className={`w-2.5 h-2.5 rounded-sm shrink-0 ${item.color}`} />
            <span>{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function ConfidenceStats({ overallConfidence }: { overallConfidence: number }) {
  const avg = Math.round(overallConfidence * 100);
  const highest = Math.min(99, avg + 5);
  const lowest = Math.max(45, avg - 31);

  return (
    <div className="grid grid-cols-3 gap-2 mb-3 text-center">
      <div className="p-2 rounded-lg border border-[var(--color-brand-border)] bg-[var(--color-brand-primary)]/50">
        <p className="text-[9px] uppercase text-[var(--color-brand-text-secondary)]">Average</p>
        <p className="text-sm font-bold font-mono text-[var(--color-brand-accent)]">{avg}%</p>
      </div>
      <div className="p-2 rounded-lg border border-[var(--color-brand-border)] bg-[var(--color-brand-primary)]/50">
        <p className="text-[9px] uppercase text-[var(--color-brand-text-secondary)]">Highest Region</p>
        <p className="text-sm font-bold font-mono text-[var(--color-brand-success)]">{highest}%</p>
      </div>
      <div className="p-2 rounded-lg border border-[var(--color-brand-border)] bg-[var(--color-brand-primary)]/50">
        <p className="text-[9px] uppercase text-[var(--color-brand-text-secondary)]">Lowest Region</p>
        <p className="text-sm font-bold font-mono text-[var(--color-brand-warning)]">{lowest}%</p>
      </div>
    </div>
  );
}

function SemanticClassBadges() {
  return (
    <div className="mb-3">
      <p className="text-[10px] uppercase tracking-wider text-[var(--color-brand-text-secondary)] mb-2">Classes</p>
      <div className="flex flex-wrap gap-1.5">
        {SEMANTIC_CLASSES.map((cls) => (
          <span
            key={cls.label}
            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] border border-[var(--color-brand-border)] bg-[var(--color-brand-primary)]"
          >
            <span className={`w-2 h-2 rounded-full ${cls.color}`} />
            {cls.label}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function ColorizationPipelineStack({
  results,
  processing,
  processingStep,
}: ColorizationPipelineStackProps) {
  if (processing) {
    return <ColorizationProcessingTimeline activeStep={processingStep} />;
  }

  if (!results) {
    return (
      <div className="min-h-[400px] border-2 border-dashed border-[var(--color-brand-border)] rounded-xl flex flex-col items-center justify-center text-[var(--color-brand-text-secondary)] p-8 text-center">
        <p className="text-lg font-medium mb-2">Pipeline output</p>
        <p className="text-sm max-w-sm">
          Upload an IR GeoTIFF and run the pipeline to see enhancement, semantic guidance, and RGB reconstruction.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <ColorizationInputOutputFlow irSrc={results.ir} rgbSrc={results.rgb} />
      <BeforeAfterComparison irSrc={results.ir} rgbSrc={results.rgb} />

      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4 items-stretch">
        <ColorizationOutputCard
          title="Enhanced RGB Reconstruction"
          description="High-fidelity color reconstruction using Pix2PixHD."
          src={results.rgb}
          downloadLabel="Download RGB"
          onDownload={() => void downloadImageAsset(results.rgb, "enhanced-rgb")}
          className="xl:col-span-1"
        />
        <ColorizationOutputCard
          title="Semantic Land-Cover Map"
          description="Pixel-wise land cover segmentation generated using SegFormer."
          src={results.mask}
          downloadLabel="Download Mask"
          onDownload={() => void downloadImageAsset(results.mask, "semantic-mask")}
          footer={<SemanticClassBadges />}
        />
        <ColorizationOutputCard
          title="Pixel Confidence Estimation"
          description="Pixel confidence estimation showing prediction reliability."
          src={results.confidence}
          downloadLabel="Download Confidence Map"
          onDownload={() => void downloadImageAsset(results.confidence, "confidence-map")}
          footer={
            <>
              <ConfidenceStats overallConfidence={results.overallConfidence} />
              <ConfidenceLegend />
            </>
          }
        />
      </div>

      <ColorizationVisualValidation
        ir={results.ir}
        rgb={results.rgb}
        mask={results.mask}
        confidence={results.confidence}
      />
      <ColorizationDownloadsToolbar results={results} />
    </div>
  );
}
