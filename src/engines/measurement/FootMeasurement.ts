import type { Point } from "../calibration/geometry";
import type { MeasurementResult } from "@/types/measurement";

/** Angle of the long axis of a filled polygon, from its area moments. */
function longAxis(p: Point[]): number {
  const ox = p[0].x, oy = p[0].y;
  let a = 0, cx = 0, cy = 0, xx = 0, yy = 0, xy = 0;
  p.forEach((q, i) => {
    const r = p[(i + 1) % p.length];
    const x = q.x - ox, y = q.y - oy, u = r.x - ox, v = r.y - oy;
    const c = x * v - u * y;
    a += c / 2;
    cx += (x + u) * c; cy += (y + v) * c;
    xx += (x * x + x * u + u * u) * c;
    yy += (y * y + y * v + v * v) * c;
    xy += (x * v + 2 * x * y + 2 * u * v + u * y) * c;
  });
  if (Math.abs(a) < 1) throw new Error("The outline encloses no area.");
  cx /= 6 * a; cy /= 6 * a;
  return 0.5 * Math.atan2(2 * (xy / (24 * a) - cx * cy), xx / (12 * a) - cx * cx - (yy / (12 * a) - cy * cy));
}

export function measureFoot(outline: Point[], pxPerMm: number): MeasurementResult {
  if (!(pxPerMm > 0)) throw new Error("Calibration is missing.");
  if (outline.length < 8) throw new Error("Tap at least 8 points around the foot.");
  const angle = longAxis(outline);
  const extent = (t: number) => {
    const d = outline.map((p) => p.x * Math.cos(t) + p.y * Math.sin(t));
    return (Math.max(...d) - Math.min(...d)) / pxPerMm;
  };
  const lengthMm = extent(angle), widthMm = extent(angle + Math.PI / 2);
  if (lengthMm < 80 || lengthMm > 350) throw new Error("That length is outside 80 to 350 mm. Check the outline and calibration.");
  return { category: "foot", lengthMm, widthMm, heightMm: null, confidence: null, uncertaintyMm: null, calibrationVerified: true };
}
