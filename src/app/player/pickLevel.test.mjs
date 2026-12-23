// Run with `pnpm test`. The demo on the player page says it decides like hls.js.
import assert from "node:assert/strict";
import { test } from "node:test";
import { pickLevel } from "./pickLevel.ts";

const factors = { abrBandWidthFactor: 0.8, abrBandWidthUpFactor: 0.6 };
const pick = (speed, inHand, last) =>
  pickLevel([1, 4, 10], factors, { speed, inHand, last, piece: 1 });

test("going up needs more room than staying", () => {
  assert.equal(pick(5, 4, 0), 0); // 60% of 5 can't carry 4
  assert.equal(pick(5, 4, 1), 1); // 80% can
  assert.equal(pick(7, 4, 0), 1);
  assert.equal(pick(100, 4, 0), 2);
});

test("it is more careful when little video is left", () => {
  assert.equal(pick(13, 4, 2), 2);
  assert.equal(pick(13, 0.9, 2), 1); // the best one would arrive too late
});

test("there is always something to play", () => {
  assert.equal(pick(0, 0, 2), 0);
  assert.equal(pick(0.5, 4, 0), 0);
});

test("with nothing left it looks at the connection only", () => {
  assert.equal(pick(100, 0, 0), 2);
});
