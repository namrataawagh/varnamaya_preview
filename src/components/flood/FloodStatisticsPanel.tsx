"use client";

import { Download } from "lucide-react";
import type { FloodAnalysisResult, FloodStatistics } from "@/lib/floodExport";
import {
  exportConfidenceMap,
  exportFloodOverlay,
  exportFloodStatsJson,
  exportSemanticMask,
} from "@/lib/floodExport";
import { FLOOD_CLASS_BREAKDOWN } from "./floodMockData";

const ALERT_STYLES: Record<FloodStatistics["alert"], string> = {
  LOW: "text-[var(--color-brand-success)] bg-[var(--color-brand-success)]/10 border-[var(--color-brand-success)]/30",
  MODERATE: "text-[var(--color-brand-accent)] bg-[var(--color-brand-accent)]/10 border-[var(--color-brand-accent)]/30",
  HIGH: "text-[var(--color-brand-warning)] bg-[var(--color-brand-warning)]/10 border-[var(--color-brand-warning)]/30",
  CRITICAL: "text-[var(--color-brand-error)] bg-[var(--color-brand-error)]/10 border-[var(--color-brand-error)]/30",
};

interface FloodStatisticsPanelProps {
  results: FloodAnalysisResult | null;
  threshold: number;
  opacity: number;
}

export default function FloodStatisticsPanel({ results, threshold, opacity }: FloodStatisticsPanelProps) {
  if (!results) return null;

  const { statistics } = results;
  const maxClass = Math.max(
    statistics.urban_km2,
    statistics.agriculture_km2,
    statistics.roads_km2,
    statistics.forest_km2
  );

  return (
    <div className="bg-[var(--color-brand-card)] rounded-xl border border-[var(--color-brand-border)] p-6 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[10px] uppercase tracking-wider text-[var(--color-brand-text-secondary)]">Flooded Area</p>
          <p className="text-3xl font-bold mt-1">{statistics.flooded_area_km2} km²</p>
        </div>
        <div className="text-right">
          <p className="text-[10px] uppercase tracking-wider text-[var(--color-brand-text-secondary)]">
            Average Confidence
          </p>
          <p className="text-2xl font-bold font-mono text-[var(--color-brand-accent)] mt-1">
            {Math.round(statistics.confidence * 100)}%
          </p>
          <p className="text-[10px] text-[var(--color-brand-text-secondary)] mt-1 max-w-[200px] ml-auto">
            Red regions indicate lower confidence predictions.
          </p>
        </div>
      </div>

      <div>
        <p className="text-[10px] uppercase tracking-wider text-[var(--color-brand-text-secondary)] mb-3">
          Affected Land Cover
        </p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {FLOOD_CLASS_BREAKDOWN.map((item) => (
            <div key={item.label} className="bg-[var(--color-brand-primary)]/50 rounded-lg p-3 border border-[var(--color-brand-border)]">
              <p className="text-xs text-[var(--color-brand-text-secondary)] mb-1">{item.label}</p>
              <p className="text-xl font-bold font-mono">
                {statistics[item.key]} <span className="text-sm font-normal text-[var(--color-brand-text-secondary)]">km²</span>
              </p>
              <div className="h-1.5 rounded-full bg-black/30 overflow-hidden mt-2">
                <div
                  className={`h-full ${item.color}`}
                  style={{ width: `${(statistics[item.key] / maxClass) * 100}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <span
          className={`px-3 py-1 rounded-full border text-xs font-bold uppercase tracking-wider ${ALERT_STYLES[statistics.alert]}`}
        >
          Alert: {statistics.alert}
        </span>

        <div className="flex flex-wrap items-center gap-1 p-1 rounded-lg border border-[var(--color-brand-border)] bg-[var(--color-brand-primary)]/50">
          <button
            type="button"
            onClick={() => void exportFloodOverlay(results.flood_overlay)}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md text-xs font-medium hover:bg-[var(--color-brand-secondary)] transition-colors"
          >
            <Download className="w-3.5 h-3.5 text-[var(--color-brand-accent)]" />
            Export GeoTIFF
          </button>
          <span className="w-px h-5 bg-[var(--color-brand-border)] hidden sm:block" />
          <button
            type="button"
            onClick={() => exportFloodStatsJson(statistics, { threshold, opacity })}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md text-xs font-medium hover:bg-[var(--color-brand-secondary)] transition-colors"
          >
            <Download className="w-3.5 h-3.5 text-[var(--color-brand-accent)]" />
            Export Statistics JSON
          </button>
          <span className="w-px h-5 bg-[var(--color-brand-border)] hidden sm:block" />
          <button
            type="button"
            onClick={() => void exportConfidenceMap(results.confidence_map)}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md text-xs font-medium hover:bg-[var(--color-brand-secondary)] transition-colors"
          >
            <Download className="w-3.5 h-3.5 text-[var(--color-brand-accent)]" />
            Export Confidence Map
          </button>
          <span className="w-px h-5 bg-[var(--color-brand-border)] hidden sm:block" />
          <button
            type="button"
            onClick={() => void exportSemanticMask(results.semantic_mask)}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md text-xs font-medium hover:bg-[var(--color-brand-secondary)] transition-colors"
          >
            <Download className="w-3.5 h-3.5 text-[var(--color-brand-accent)]" />
            Download Semantic Mask
          </button>
        </div>
      </div>
    </div>
  );
}
