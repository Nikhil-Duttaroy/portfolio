// Run with `pnpm test`. The player page says what happens in a lift, on a
// train and with adapting off. These hold it to that.
import assert from "node:assert/strict";
import { test } from "node:test";
import { hlsConfig } from "../../demos/hlsConfig.ts";
import { inHand, LEVELS, openStream, readyStream, step } from "./adaptive.ts";

const LIFT = 0.5;
const WIFI = 40;
const [P240, , P1080, P4K] = LEVELS.keys();

/** Watches for some seconds at 60 frames a second. */
const watch = (stream, seconds, { speed, startLevel = P1080, adapt = true }) => {
  let most = 0;
  for (let i = 0; i < seconds * 60; i++) {
    stream = step(stream, 1 / 60, { speed, startLevel, adapt });
    most = Math.max(most, inHand(stream));
  }
  return { ...stream, most };
};

test("in a lift the picture softens instead of stopping", () => {
  const end = watch(readyStream(P1080), 30, { speed: LIFT });
  assert.equal(end.showing, P240);
  assert.equal(end.waited, 0);
});

test("without adapting, a lift means waiting", () => {
  const end = watch(readyStream(P1080), 30, { speed: LIFT, adapt: false });
  assert.equal(end.showing, P1080);
  assert.ok(end.waited > 15, `waited ${end.waited}`);
});

test("on office Wi-Fi it goes up to 4K and stays there", () => {
  const end = watch(readyStream(P240), 30, { speed: WIFI });
  assert.equal(end.showing, P4K);
  assert.equal(end.waited, 0);
});

test("on a slow connection, a video that opens on 4K takes longer to start", () => {
  const start = (startLevel) =>
    watch(openStream(), 60, { speed: LIFT, startLevel }).waited;
  assert.ok(start(P240) < 1);
  assert.ok(start(P4K) > 10 * start(P240));
});

test("it never keeps more video ready than the config says", () => {
  const { most } = watch(openStream(), 30, { speed: WIFI });
  assert.ok(most <= hlsConfig.maxBufferLength, `kept ${most}`);
});

test("a step leaves the stream it was given alone", () => {
  const before = readyStream(P1080);
  const copy = structuredClone(before);
  step(before, 1, { speed: LIFT, startLevel: P1080, adapt: true });
  assert.deepEqual(before, copy);
});
