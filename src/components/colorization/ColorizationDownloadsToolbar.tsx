"use client";

import { Download } from "lucide-react";
import type { AnalysisResults } from "@/lib/pipelineImages";
import { downloadImageAsset, downloadPlaceholderText } from "@/lib/downloadAsset";

interface ColorizationDownloadsToolbarProps {
  results: AnalysisResults;
}

export default function ColorizationDownloadsToolbar({ results }: ColorizationDownloadsToolbarProps) {
  const exports = [
    {
      label: "RGB Image",
      action: () => void downloadImageAsset(results.rgb, "enhanced-rgb"),
    },
    {
      label: "Semantic Mask",
      action: () => void downloadImageAsset(results.mask, "semantic-mask"),
    },
    {
      label: "Confidence Map",
      action: () => void downloadImageAsset(results.confidence, "confidence-map"),
    },
    {
      label: "GeoTIFF",
      action: () =>
        downloadPlaceholderText(
          "colorized_output.txt",
          "VARNAMAYA GeoTIFF Export — Placeholder\n\nIn production this delivers a georeferenced GeoTIFF aligned to the source scene CRS."
        ),
    },
    {
      label: "Statistics JSON",
      action: () => {
        const payload = {
          psnr: results.metrics.psnr,
          ssim: results.metrics.ssim,
          lpips: results.metrics.lpips,
          inference_time_s: results.metrics.time,
          average_pixel_confidence: results.overallConfidence,
          exported_at: new Date().toISOString(),
          pipeline_version: "varnamaya-v1.8.2",
        };
        const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const anchor = document.createElement("a");
        anchor.href = url;
        anchor.download = `inference-stats-${new Date().toISOString().slice(0, 10)}.json`;
        anchor.click();
        URL.revokeObjectURL(url);
      },
    },
  ];

  return (
    <div className="bg-[var(--color-brand-card)] rounded-xl border border-[var(--color-brand-border)] p-4">
      <p className="text-[10px] uppercase tracking-wider text-[var(--color-brand-text-secondary)] mb-3">Downloads</p>
      <div className="flex flex-wrap items-center gap-1 p-1 rounded-lg border border-[var(--color-brand-border)] bg-[var(--color-brand-primary)]/50">
        {exports.map((item, index) => (
          <span key={item.label} className="contents">
            {index > 0 ? <span className="w-px h-5 bg-[var(--color-brand-border)] hidden sm:block" /> : null}
            <button
              type="button"
              onClick={item.action}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md text-xs font-medium hover:bg-[var(--color-brand-secondary)] hover:shadow-[0_0_10px_rgba(155,255,58,0.2)] transition-all"
            >
              <Download className="w-3.5 h-3.5 text-[var(--color-brand-accent)]" />
              {item.label}
            </button>
          </span>
        ))}
      </div>
    </div>
  );
}
