import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  // Mock endpoint for colorize
  const formData = await request.formData();
  
  // Return dummy response
  return NextResponse.json({
    success: true,
    data: {
      colorized_rgb: 'base64_encoded_png_string_here',
      semantic_mask: 'base64_encoded_png_string_here',
      confidence_map: 'base64_encoded_png_string_here',
      spectral_indices: {
        ndvi: 68,
        mndwi: 24,
        ndbi: 45
      }
    }
  });
}
