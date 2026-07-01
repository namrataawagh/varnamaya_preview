export interface FloodStatistics {
  flooded_area_km2: number;
  urban_km2: number;
  agriculture_km2: number;
  roads_km2: number;
  forest_km2: number;
  confidence: number;
  alert: "LOW" | "MODERATE" | "HIGH" | "CRITICAL";
}

export interface FloodAnalysisResult {
  pre_ir: string;
  post_ir: string;
  pre_rgb: string;
  post_rgb: string;
  semantic_mask: string;
  change_detection: string;
  flood_overlay: string;
  confidence_map: string;
  statistics: FloodStatistics;
  pipeline: {
    pre_inference_ms: number;
    post_inference_ms: number;
  };
}

function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  anchor.click();
  URL.revokeObjectURL(url);
}

export function exportFloodStatsJson(statistics: FloodStatistics, meta?: { threshold?: number; opacity?: number }) {
  const payload = {
    ...statistics,
    threshold: meta?.threshold,
    overlay_opacity: meta?.opacity,
    exported_at: new Date().toISOString(),
    pipeline_version: "varnamaya-v1.8.2",
  };

  const dateSlug = new Date().toISOString().slice(0, 10);
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  downloadBlob(blob, `flood-stats-${dateSlug}.json`);
}

export async function exportImageAsset(imagePath: string, filenamePrefix: string) {
  const dateSlug = new Date().toISOString().slice(0, 10);

  try {
    const response = await fetch(imagePath);
    const blob = await response.blob();
    downloadBlob(blob, `${filenamePrefix}-${dateSlug}.png`);
    return;
  } catch {
    const placeholder = [
      `VARNAMAYA ${filenamePrefix} Export — Placeholder`,
      "",
      "In production this export will deliver a georeferenced raster aligned to the source scene.",
    ].join("\n");

    const blob = new Blob([placeholder], { type: "text/plain" });
    downloadBlob(blob, `${filenamePrefix}-${dateSlug}.txt`);
  }
}

export async function exportFloodOverlay(overlayPath: string) {
  await exportImageAsset(overlayPath, "flood-overlay");
}

export async function exportConfidenceMap(confidencePath: string) {
  await exportImageAsset(confidencePath, "confidence-map");
}

export async function exportSemanticMask(maskPath: string) {
  await exportImageAsset(maskPath, "semantic-mask");
}
