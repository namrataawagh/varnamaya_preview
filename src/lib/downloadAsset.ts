export function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  anchor.click();
  URL.revokeObjectURL(url);
}

export async function downloadImageAsset(imagePath: string, filenamePrefix: string) {
  const dateSlug = new Date().toISOString().slice(0, 10);

  try {
    const response = await fetch(imagePath);
    const blob = await response.blob();
    downloadBlob(blob, `${filenamePrefix}-${dateSlug}.png`);
  } catch {
    const placeholder = [
      `VARNAMAYA ${filenamePrefix} Export — Placeholder`,
      "",
      "In production this export will deliver a georeferenced raster aligned to the source scene.",
    ].join("\n");
    downloadBlob(new Blob([placeholder], { type: "text/plain" }), `${filenamePrefix}-${dateSlug}.txt`);
  }
}

export function downloadPlaceholderText(filename: string, body: string) {
  downloadBlob(new Blob([body], { type: "text/plain" }), filename);
}
