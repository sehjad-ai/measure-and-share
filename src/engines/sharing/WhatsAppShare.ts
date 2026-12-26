import type { MeasurementResult } from "@/types/measurement";

export function buildMessage(r: MeasurementResult): string {
  if (r.lengthMm == null || r.widthMm == null || !r.calibrationVerified) throw new Error("No valid measurement to share.");
  return [
    "Foot Measurement", "",
    `Length: ${r.lengthMm.toFixed(0)} mm (${(r.lengthMm / 10).toFixed(1)} cm)`,
    `Width: ${r.widthMm.toFixed(0)} mm (${(r.widthMm / 10).toFixed(1)} cm)`,
    "Measurement method: Calibrated photo, outline traced by hand",
    "Measurement quality: Not validated", "",
    "Please use these measurements to help select suitable footwear. Actual fit and manufacturer sizing may vary.",
  ].join("\n");
}

export const whatsAppUrl = (message: string) => `https://wa.me/?text=${encodeURIComponent(message)}`;
