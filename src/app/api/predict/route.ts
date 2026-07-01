import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  await request.formData();

  return NextResponse.json({
    success: true,
    data: {
      colorized_rgb: '/colorized_rgb.png',
      enhanced_ir: '/raw_ir.png',
      semantic_mask: '/semantic_mask.png',
      confidence_map: '/confidence_map.png',
      metrics: {
        psnr: 31.42,
        ssim: 0.86,
        lpips: 0.14,
        fid: 42.1,
        inference_time_ms: 1240,
        overall_confidence: 0.93,
        ndvi_coverage: 68,
        mndwi_coverage: 24,
        ndbi_coverage: 45,
      },
    },
  });
}
