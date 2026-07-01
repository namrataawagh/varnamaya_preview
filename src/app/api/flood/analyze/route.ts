import { NextResponse } from "next/server";
import { FALLBACK } from "@/lib/pipelineImages";

export async function POST(request: Request) {
  const formData = await request.formData();
  const threshold = Number(formData.get("threshold") ?? 0.3);
  const opacity = Number(formData.get("opacity") ?? 70);

  return NextResponse.json({
    success: true,
    data: {
      pre_rgb: FALLBACK.rgb,
      post_rgb: FALLBACK.rgb,
      flood_overlay: FALLBACK.rgb,
      semantic_mask: FALLBACK.mask,
      change_detection: FALLBACK.confidence,
      confidence_map: FALLBACK.confidence,
      statistics: {
        flooded_area_km2: 28,
        urban_km2: 5,
        agriculture_km2: 18,
        roads_km2: 3,
        forest_km2: 2,
        confidence: 0.91,
        alert: threshold >= 0.25 ? "HIGH" : "MODERATE",
      },
      pipeline: {
        pre_inference_ms: 1180,
        post_inference_ms: 1240,
      },
      params: { threshold, opacity },
    },
  });
}
