"use client";

import { UploadCloud, Image as ImageIcon, CheckCircle } from "lucide-react";
import PipelineComponentCards from "./PipelineComponentCards";

interface ColorizationInputPanelProps {
  file: File | null;
  onFileSelect: (file: File) => void;
  processing: boolean;
  error: string | null;
  onRun: () => void;
}

export default function ColorizationInputPanel({
  file,
  onFileSelect,
  processing,
  error,
  onRun,
}: ColorizationInputPanelProps) {
  return (
    <>
      <div className="bg-[var(--color-brand-card)] p-6 rounded-xl border border-[var(--color-brand-border)]">
        <h3 className="font-heading font-bold text-lg mb-4 flex items-center gap-2">
          <UploadCloud className="text-[var(--color-brand-accent)]" /> Upload IR GeoTIFF
        </h3>
        <label className="block border-2 border-dashed border-[var(--color-brand-accent)]/50 rounded-xl p-8 text-center hover:bg-[var(--color-brand-accent)]/5 transition-colors cursor-pointer">
          <input
            type="file"
            accept=".tif,.tiff,.geotiff"
            className="sr-only"
            onChange={(e) => {
              const selected = e.target.files?.[0];
              if (selected) onFileSelect(selected);
            }}
          />
          <ImageIcon className="w-12 h-12 text-[var(--color-brand-accent)] mx-auto mb-4 opacity-75" />
          <p className="font-medium mb-2">Browse or drop Landsat Band 10 GeoTIFF</p>
          <p className="text-sm text-[var(--color-brand-text-secondary)]">.tif .tiff .geotiff (Max: 500MB)</p>
          {file ? (
            <div className="mt-4 text-[var(--color-brand-success)] font-medium text-sm flex justify-center items-center gap-1">
              <CheckCircle className="w-4 h-4" /> {file.name || "File selected"}
            </div>
          ) : null}
        </label>
      </div>

      <PipelineComponentCards />

      {error ? <p className="text-xs text-[var(--color-brand-warning)]">{error}</p> : null}

      <button
        type="button"
        onClick={onRun}
        disabled={processing}
        className="w-full py-4 bg-[var(--color-brand-accent)] text-[var(--color-brand-primary)] font-bold rounded-lg hover:bg-[var(--color-brand-accent)]/90 transition-all disabled:opacity-50 flex justify-center items-center gap-2"
      >
        {processing ? (
          <span className="w-5 h-5 border-2 border-[var(--color-brand-primary)] border-t-transparent rounded-full animate-spin" />
        ) : (
          "Run"
        )}
      </button>
    </>
  );
}
