import { test } from "node:test";
import assert from "node:assert/strict";
import { checkQuad, distance, orderCorners, project, solveHomography } from "../src/engines/calibration/geometry";

const square = [{ x: 0, y: 0 }, { x: 100, y: 0 }, { x: 100, y: 100 }, { x: 0, y: 100 }];
const camera = [3, 0.2, 200, -0.1, 2.8, 150, 0.0004, 0.0003, 1];

test("recovers millimetres from a perspective view", () => {
  const h = solveHomography(square.map((p) => project(camera, p)), square);
  const [a, b] = [{ x: 150, y: 20 }, { x: 150, y: 270 }].map((p) => project(h, project(camera, p)));
  assert.ok(Math.abs(distance(a, b) - 250) < 1e-6);
});
test("orders shuffled corners", () => {
  assert.deepEqual(orderCorners([square[2], square[0], square[3], square[1]]), square);
});
test("rejects degenerate corners", () => {
  assert.throws(() => solveHomography([square[0], square[0], square[0], square[0]], square));
});
test("validates marker size, position and tilt", () => {
  const at = (s: number, o: number) => square.map((p) => ({ x: p.x * s + o, y: p.y * s + o }));
  assert.equal(checkQuad(at(2, 50), 1000, 1000), null);
  assert.match(checkQuad(at(0.5, 50), 1000, 1000)!, /small/);
  assert.match(checkQuad(at(2, 0), 1000, 1000)!, /edge/);
  const skewed = [{ x: 100, y: 100 }, { x: 250, y: 100 }, { x: 400, y: 400 }, { x: 50, y: 400 }];
  assert.match(checkQuad(skewed, 1000, 1000)!, /tilted/);
});
