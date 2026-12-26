export interface Point { x: number; y: number }
export const MARKER_MM = 100;

export const distance = (a: Point, b: Point) => Math.hypot(a.x - b.x, a.y - b.y);

/** Clockwise on screen, starting nearest the top left. */
export function orderCorners(points: Point[]): Point[] {
  const cx = points.reduce((s, p) => s + p.x, 0) / points.length;
  const cy = points.reduce((s, p) => s + p.y, 0) / points.length;
  const sorted = [...points].sort((a, b) => Math.atan2(a.y - cy, a.x - cx) - Math.atan2(b.y - cy, b.x - cx));
  const first = sorted.reduce((best, p, i) => (p.x + p.y < sorted[best].x + sorted[best].y ? i : best), 0);
  return sorted.map((_, i) => sorted[(first + i) % sorted.length]);
}

/** 3x3 row-major matrix mapping four source points onto four targets. */
export function solveHomography(from: Point[], to: Point[]): number[] {
  const m = from.flatMap(({ x, y }, i) => {
    const { x: u, y: v } = to[i];
    return [[x, y, 1, 0, 0, 0, -u * x, -u * y, u], [0, 0, 0, x, y, 1, -v * x, -v * y, v]];
  });
  for (let c = 0; c < 8; c++) {
    let pivot = c;
    for (let r = c + 1; r < 8; r++) if (Math.abs(m[r][c]) > Math.abs(m[pivot][c])) pivot = r;
    if (Math.abs(m[pivot][c]) < 1e-9) throw new Error("Marker corners are degenerate.");
    [m[c], m[pivot]] = [m[pivot], m[c]];
    for (let r = 0; r < 8; r++) {
      if (r === c) continue;
      const f = m[r][c] / m[c][c];
      for (let k = c; k < 9; k++) m[r][k] -= f * m[c][k];
    }
  }
  return [...m.map((row, i) => row[8] / row[i]), 1];
}

export function project(h: number[], { x, y }: Point): Point {
  const w = h[6] * x + h[7] * y + h[8];
  return { x: (h[0] * x + h[1] * y + h[2]) / w, y: (h[3] * x + h[4] * y + h[5]) / w };
}

/** Returns why ordered corners are unusable, or null. Thresholds are untuned heuristics. */
export function checkQuad(q: Point[], width: number, height: number): string | null {
  if (q.some((p) => p.x < 8 || p.y < 8 || p.x > width - 8 || p.y > height - 8))
    return "The marker touches the photo edge. Keep all of it in view.";
  const [top, right, bottom, left] = q.map((p, i) => distance(p, q[(i + 1) % 4]));
  if (Math.min(top, right, bottom, left) < 100) return "The marker is too small in the photo. Move the camera closer.";
  const off = (a: number, b: number, limit: number) => Math.max(a, b) / Math.min(a, b) > limit;
  if (off(top, bottom, 1.25) || off(left, right, 1.25) || off(top + bottom, left + right, 1.4))
    return "The camera is tilted too far. Hold it directly above the floor.";
  return null;
}
