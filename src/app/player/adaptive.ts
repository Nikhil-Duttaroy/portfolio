import { pickQuality } from "@/demos/pickQuality";

/** The qualities on offer. `width` is how many pixels wide each is drawn. */
export const LADDER = [
  { name: "240p", mbps: 0.4, width: 72 },
  { name: "480p", mbps: 1.5, width: 170 },
  { name: "1080p", mbps: 6, width: 520 },
  { name: "4K", mbps: 20, width: 1280 },
];

const PIECE = 0.5; // the video arrives in pieces this many seconds long
export const FULL = 4; // seconds of video kept in hand
const RESTART = 1; // after running dry, wait for this much before playing

type Quality = (typeof LADDER)[number];

export interface Stream {
  /** How far the picture has played, in seconds. */
  at: number;
  /** Pieces waiting to be shown, next one first. */
  pieces: Quality[];
  /** How far into the first piece the picture is. */
  into: number;
  loading: { quality: Quality; done: number } | null;
  showing: Quality;
  stalled: boolean;
  waited: number;
}

export const startStream = (): Stream => ({
  at: 0,
  pieces: [LADDER[2], LADDER[2], LADDER[2], LADDER[2]],
  into: 0,
  loading: null,
  showing: LADDER[2],
  stalled: false,
  waited: 0,
});

export const inHand = (stream: Stream) =>
  Math.max(stream.pieces.length * PIECE - stream.into, 0);

/** Moves a stream on by `dt` seconds over a connection of `speed` Mbps. */
export function step(stream: Stream, dt: number, speed: number, adapt: boolean) {
  const next = { ...stream, pieces: [...stream.pieces] };
  const best = adapt
    ? pickQuality(LADDER, speed, inHand(next))
    : LADDER[LADDER.length - 1];

  // Download. A piece that is now too big for the connection is dropped.
  if (!next.loading && next.pieces.length * PIECE < FULL) {
    next.loading = { quality: best, done: 0 };
  } else if (next.loading && adapt && best.mbps < next.loading.quality.mbps) {
    next.loading = { quality: best, done: 0 };
  }
  if (next.loading) {
    const { quality, done } = next.loading;
    const now = done + (dt * speed) / (quality.mbps * PIECE);
    if (now >= 1) next.pieces.push(quality);
    next.loading = now >= 1 ? null : { quality, done: now };
  }

  // Play.
  if (next.stalled) {
    next.waited += dt;
    next.stalled = inHand(next) < RESTART;
    return next;
  }
  next.at += dt;
  next.into += dt;
  while (next.into >= PIECE && next.pieces.length) {
    next.into -= PIECE;
    next.pieces.shift();
  }
  if (next.pieces.length) next.showing = next.pieces[0];
  else Object.assign(next, { stalled: true, into: 0 });
  return next;
}
