import { distance, MARKER_MM, project, solveHomography, type Point } from "./geometry";

/* eslint-disable @typescript-eslint/no-explicit-any */
export function correctPerspective(cv: any, rgba: any, corners: Point[]) {
  const side = corners.reduce((s, p, i) => s + distance(p, corners[(i + 1) % 4]), 0) / 4;
  const pxPerMm = Math.min(8, Math.max(2, side / MARKER_MM));
  const s = MARKER_MM * pxPerMm;
  const h = solveHomography(corners, [{ x: 0, y: 0 }, { x: s, y: 0 }, { x: s, y: s }, { x: 0, y: s }]);

  const frame = [{ x: 0, y: 0 }, { x: rgba.cols, y: 0 }, { x: rgba.cols, y: rgba.rows }, { x: 0, y: rgba.rows }];
  const behind = frame.some((p) => h[6] * p.x + h[7] * p.y + h[8] <= 0);
  const mapped = frame.map((p) => project(h, p));
  const minX = Math.min(...mapped.map((p) => p.x)), minY = Math.min(...mapped.map((p) => p.y));
  const width = Math.ceil(Math.max(...mapped.map((p) => p.x)) - minX);
  const height = Math.ceil(Math.max(...mapped.map((p) => p.y)) - minY);
  if (behind || width > 4000 || height > 4000) throw new Error("The camera is tilted too far. Retake from directly above.");

  // Shift the result so no part of the photo lands at negative coordinates.
  const shifted = h.map((v, i) => (i < 3 ? v - minX * h[6 + (i % 3)] : i < 6 ? v - minY * h[6 + (i % 3)] : v));
  const matrix = cv.matFromArray(3, 3, cv.CV_64F, shifted), out = new cv.Mat();
  try {
    cv.warpPerspective(rgba, out, matrix, new cv.Size(width, height), cv.INTER_LINEAR, cv.BORDER_CONSTANT, new cv.Scalar(255, 255, 255, 255));
    const canvas = document.createElement("canvas");
    cv.imshow(canvas, out);
    return { canvas, pxPerMm };
  } finally {
    matrix.delete();
    out.delete();
  }
}
