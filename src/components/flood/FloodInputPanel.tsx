"use client";

import { UploadCloud, CheckCircle } from "lucide-react";
import FloodPipelineSummary from "./FloodPipelineSummary";

interface FloodInputPanelProps {
  preFile: File | null;
  postFile: File | null;
  onPreSelect: (file: File) => void;
  onPostSelect: (file: File) => void;
  threshold: number;
  onThresholdChange: (value: number) => void;
  opacity: number;
  onOpacityChange: (value: number) => void;
  processing: boolean;
  error: string | null;
  onAnalyze: () => void;
}

function UploadSlot({
  label,
  helper,
  file,
  onSelect,
}: {
  label: string;
  helper: string;
  file: File | null;
  onSelect: (file: File) => void;
}) {
  return (
    <div>
      <p className="text-sm font-medium mb-1">{label}</p>
      <p className="text-xs text-[var(--color-brand-text-secondary)] mb-2">{helper}</p>
      <label className="block border border-[var(--color-brand-border)] rounded-xl p-4 text-center hover:border-[var(--color-brand-accent)]/50 transition-colors cursor-pointer bg-[var(--color-brand-primary)]">
        <input
          type="file"
          accept=".tif,.tiff,.geotiff,.png,.jpg"
          className="sr-only"
          onChange={(e) => {
            const selected = e.target.files?.[0];
            if (selected) onSelect(selected);
          }}
        />
        <UploadCloud className="w-8 h-8 text-[var(--color-brand-accent)] mx-auto mb-2 opacity-75" />
        <p className="text-xs text-[var(--color-brand-text-secondary)]">Click to upload</p>
        {file ? (
          <p className="mt-2 text-[var(--color-brand-success)] text-xs flex justify-center items-center gap-1">
            <CheckCircle className="w-3.5 h-3.5" /> {file.name}
          </p>
        ) : null}
      </label>
    </div>
  );
}

export default function FloodInputPanel({
  preFile,
  postFile,
  onPreSelect,
  onPostSelect,
  threshold,
  onThresholdChange,
  opacity,
  onOpacityChange,
  processing,
  error,
  onAnalyze,
}: FloodInputPanelProps) {
  const canAnalyze = Boolean(preFile && postFile) && !processing;

  return (
    <>
      <div className="bg-[var(--color-brand-card)] p-6 rounded-xl border border-[var(--color-brand-border)] space-y-4">
        <UploadSlot
          label="Input IR (Pre-Flood)"
          helper="Upload IR image before flood event"
          file={preFile}
          onSelect={onPreSelect}
        />
        <UploadSlot
          label="Input IR (Post-Flood)"
          helper="Upload IR image after flood event"
          file={postFile}
          onSelect={onPostSelect}
        />

        <div>
          <div className="flex justify-between text-sm mb-2">
            <span>Threshold</span>
            <span className="font-mono text-[var(--color-brand-accent)]">{threshold.toFixed(2)}</span>
          </div>
          <input
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={threshold}
            onChange={(e) => onThresholdChange(Number(e.target.value))}
            className="w-full accent-[var(--color-brand-accent)]"
          />
        </div>

        <div>
          <div className="flex justify-between text-sm mb-2">
            <span>Overlay Opacity</span>
            <span className="font-mono text-[var(--color-brand-accent)]">{opacity}%</span>
          </div>
          <input
            type="range"
            min={0}
            max={100}
            step={1}
            value={opacity}
            onChange={(e) => onOpacityChange(Number(e.target.value))}
            className="w-full accent-[var(--color-brand-accent)]"
          />
        </div>
      </div>

      {error ? <p className="text-xs text-[var(--color-brand-warning)]">{error}</p> : null}

      <button
        type="button"
        onClick={onAnalyze}
        disabled={!canAnalyze}
        className="w-full py-4 bg-[var(--color-brand-accent)] text-[var(--color-brand-primary)] font-bold rounded-lg hover:bg-[var(--color-brand-accent)]/90 transition-all disabled:opacity-50"
      >
        {processing ? (
          <span className="inline-block w-5 h-5 border-2 border-[var(--color-brand-primary)] border-t-transparent rounded-full animate-spin" />
        ) : (
          "Analyze Flood"
        )}
      </button>

      <FloodPipelineSummary />
    </>
  );
}
