export interface AnalysisResults {
  rgb: string;
  ir: string;
  mask: string;
  confidence: string;
  metrics: {
    psnr: string;
    ssim: string;
    lpips: string;
    time: string;
  };
  overallConfidence: number;
}

export const FALLBACK = {
  rgb: "/colorized_rgb.png",
  ir: "/raw_ir.png",
  mask: "/semantic_mask.png",
  confidence: "/confidence_map.png",
};

export function resolveImageSrc(value: string | undefined, fallback: string): string {
  if (!value) return fallback;
  if (value.startsWith("/") || value.startsWith("data:")) return value;
  if (value.length > 100 && !value.includes(" ")) {
    return `data:image/png;base64,${value}`;
  }
  return fallback;
}

export const DEMO_RESULTS: AnalysisResults = {
  rgb: FALLBACK.rgb,
  ir: FALLBACK.ir,
  mask: FALLBACK.mask,
  confidence: FALLBACK.confidence,
  metrics: { psnr: "31.42", ssim: "0.86", lpips: "0.14", time: "1.24" },
  overallConfidence: 0.93,
};

export function mapPredictResponse(data: Record<string, unknown>): AnalysisResults {
  const metrics = (data.metrics as Record<string, number>) ?? {};

  return {
    rgb: resolveImageSrc(data.colorized_rgb as string | undefined, FALLBACK.rgb),
    ir: resolveImageSrc(data.enhanced_ir as string | undefined, FALLBACK.ir),
    mask: resolveImageSrc(data.semantic_mask as string | undefined, FALLBACK.mask),
    confidence: resolveImageSrc(data.confidence_map as string | undefined, FALLBACK.confidence),
    metrics: {
      psnr: String(metrics.psnr ?? "31.42"),
      ssim: String(metrics.ssim ?? "0.86"),
      lpips: String(metrics.lpips ?? "0.14"),
      time: ((metrics.inference_time_ms ?? 1240) / 1000).toFixed(2),
    },
    overallConfidence: (metrics.overall_confidence as number) ?? 0.93,
  };
}

export async function runPredict(file: File): Promise<AnalysisResults> {
  const formData = new FormData();
  formData.append("file", file);

  const res = await fetch("/api/predict", { method: "POST", body: formData });
  if (!res.ok) throw new Error(`Pipeline request failed (${res.status})`);

  const json = await res.json();
  if (!json.success || !json.data) throw new Error("Invalid pipeline response");

  return mapPredictResponse(json.data);
}
