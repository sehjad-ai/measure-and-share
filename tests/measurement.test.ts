import { test } from "node:test";
import assert from "node:assert/strict";
import { measureFoot } from "../src/engines/measurement/FootMeasurement";
import { buildMessage } from "../src/engines/sharing/WhatsAppShare";

// A rotated 250 x 100 mm rectangle at 4 px/mm, traced with 8 points.
const outline = [[0, 0], [125, 0], [250, 0], [250, 50], [250, 100], [125, 100], [0, 100], [0, 50]]
  .map(([x, y]) => ({ x: 500 + 4 * (x * 0.8 - y * 0.6), y: 500 + 4 * (x * 0.6 + y * 0.8) }));

test("measures length and width of a rotated shape", () => {
  const r = measureFoot(outline, 4);
  assert.ok(Math.abs(r.lengthMm! - 250) < 0.01 && Math.abs(r.widthMm! - 100) < 0.01);
  assert.match(buildMessage(r), /Length: 250 mm \(25.0 cm\)/);
});
test("rejects missing outline or calibration", () => {
  assert.throws(() => measureFoot([], 4));
  assert.throws(() => measureFoot(outline, 0));
});
