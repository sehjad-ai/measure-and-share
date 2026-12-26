import { orderCorners, type Point } from "./geometry";

/* eslint-disable @typescript-eslint/no-explicit-any */
/** Finds a black square holding a white square holding a black square. */
export function detectMarkers(cv: any, rgba: any): Point[][] {
  const gray = new cv.Mat(), binary = new cv.Mat(), tree = new cv.Mat();
  const contours = new cv.MatVector();
  try {
    cv.cvtColor(rgba, gray, cv.COLOR_RGBA2GRAY);
    cv.GaussianBlur(gray, gray, new cv.Size(3, 3), 0);
    cv.threshold(gray, binary, 0, 255, cv.THRESH_BINARY_INV + cv.THRESH_OTSU);
    cv.findContours(binary, contours, tree, cv.RETR_TREE, cv.CHAIN_APPROX_SIMPLE);

    const quad = (i: number) => {
      const contour = contours.get(i), approx = new cv.Mat();
      try {
        cv.approxPolyDP(contour, approx, 0.03 * cv.arcLength(contour, true), true);
        if (approx.rows !== 4 || !cv.isContourConvex(approx)) return null;
        const d = approx.data32S;
        return { area: cv.contourArea(approx) as number, points: [0, 1, 2, 3].map((k) => ({ x: d[k * 2], y: d[k * 2 + 1] })) };
      } finally {
        contour.delete();
        approx.delete();
      }
    };
    const child = (parent: number, outer: number, min: number, max: number) => {
      for (let i = tree.data32S[parent * 4 + 2]; i >= 0; i = tree.data32S[i * 4]) {
        const q = quad(i);
        if (q && q.area / outer > min && q.area / outer < max) return i;
      }
      return -1;
    };

    const found: Point[][] = [];
    for (let i = 0; i < contours.size(); i++) {
      const outer = quad(i);
      if (!outer || outer.area < 2500) continue;
      const hole = child(i, outer.area, 0.28, 0.45);
      if (hole >= 0 && child(hole, outer.area, 0.025, 0.065) >= 0) found.push(orderCorners(outer.points));
    }
    return found;
  } finally {
    gray.delete(); binary.delete(); tree.delete(); contours.delete();
  }
}
