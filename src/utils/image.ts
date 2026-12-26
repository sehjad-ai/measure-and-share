import type { CapturedImage } from "@/types/measurement";

const MAX_SIDE = 2000;

/** Downscales and re-encodes in the browser, which also drops photo metadata. */
export async function toCapturedImage(source: ImageBitmapSource): Promise<CapturedImage> {
  const bitmap = await createImageBitmap(source);
  const scale = Math.min(1, MAX_SIDE / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Canvas is not available");
  context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  const blob = await new Promise<Blob | null>((done) => canvas.toBlob(done, "image/jpeg", 0.92));
  const { width, height } = canvas;
  canvas.width = canvas.height = 0;
  if (!blob) throw new Error("Could not encode image");
  return { url: URL.createObjectURL(blob), blob, width, height };
}
