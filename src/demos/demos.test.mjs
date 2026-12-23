// Run with `pnpm test`. These two files are printed on the site, so they had
// better be right.
import assert from "node:assert/strict";
import { test } from "node:test";
import { checkClaim, LIMIT } from "./claim.ts";
import { pickQuality } from "./pickQuality.ts";

test("a claim needs a receipt first, then a small enough amount", () => {
  assert.equal(checkClaim({ amount: 100, receipt: false }), "Add a receipt");
  assert.equal(checkClaim({ amount: LIMIT, receipt: true }), "Approved");
  assert.equal(
    checkClaim({ amount: LIMIT + 1, receipt: true }),
    "Needs a manager"
  );
});

const ladder = [
  { name: "low", mbps: 1 },
  { name: "mid", mbps: 4 },
  { name: "high", mbps: 10 },
];
const pick = (speed, inHand) => pickQuality(ladder, speed, inHand).name;

test("quality goes up only when the connection has room to spare", () => {
  assert.equal(pick(4, 4), "low"); // 4 Mbps can't be trusted to stay at 4
  assert.equal(pick(5, 4), "mid");
  assert.equal(pick(100, 4), "high");
});

test("quality is more careful when little video is left", () => {
  assert.equal(pick(6, 4), "mid");
  assert.equal(pick(6, 0.5), "low");
});

test("there is always something to play", () => {
  assert.equal(pick(0, 0), "low");
});
