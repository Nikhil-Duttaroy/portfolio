import { hlsConfig } from "../../demos/hlsConfig.ts";
import { pickLevel } from "./pickLevel.ts";

/** The qualities on offer. `width` is how many pixels wide each is drawn. */
export const LEVELS = [
  { name: "240p", mbps: 0.4, width: 72 },
  { name: "480p", mbps: 1.5, width: 170 },
  { name: "1080p", mbps: 6, width: 520 },
  { name: "4K", mbps: 20, width: 1280 },
];
const BITRATES = LEVELS.map(({ mbps }) => mbps);

const PIECE = 0.5; // the video arrives in pieces this many seconds long
const FULL = hlsConfig.maxBufferLength;
const RESTART = 1; // after running dry, wait for this much before playing

export interface Stream {
  /** How far the picture has played, in seconds. */
  at: number;
  /** The levels of the pieces waiting to be shown, next one first. */
  pieces: number[];
  /** How far into the first piece the picture is. */
  into: number;
  loading: { level: number; done: number } | null;
  /** The level on screen. Nothing is, until the first piece is here. */
  showing: number | null;
  stalled: boolean;
  waited: number;
}

/** A stream that has only just been opened. */
export const openStream = (): Stream => ({
  at: 0,
  pieces: [],
  into: 0,
  loading: null,
  showing: null,
  stalled: true,
  waited: 0,
});

/** A stream that is ready to play, with a picture to look at until then. */
export const readyStream = (level: number): Stream => ({
  ...openStream(),
  pieces: [level, level, level, level],
  showing: level,
  stalled: false,
});

export const inHand = (stream: Stream) =>
  Math.max(stream.pieces.length * PIECE - stream.into, 0);

/** How full it is, from 0 to 1. */
export const fullness = (stream: Stream) => Math.min(inHand(stream) / FULL, 1);

/** Moves a stream on by `dt` seconds over a connection of `speed` Mbps. It
 *  opens on `startLevel`, and stays there if it doesn't adapt. */
export function step(
  stream: Stream,
  dt: number,
  { speed, startLevel, adapt }: { speed: number; startLevel: number; adapt: boolean }
) {
  const next = { ...stream, pieces: [...stream.pieces] };
  const last = next.pieces.at(-1) ?? next.showing;
  const level =
    adapt && last !== null
      ? pickLevel(BITRATES, hlsConfig, {
          speed,
          inHand: inHand(next),
          last,
          piece: PIECE,
        })
      : startLevel;
  /** Seconds until a piece is here. */
  const wait = (of: number, done = 0) =>
    ((1 - done) * BITRATES[of] * PIECE) / speed;

  // Download. Once it plays, a piece that would come too late makes way for a
  // smaller one.
  if (!next.loading) {
    if (inHand(next) + PIECE <= FULL) next.loading = { level, done: 0 };
  } else if (adapt && next.showing !== null) {
    const left = wait(next.loading.level, next.loading.done);
    if (left > inHand(next) && wait(level) < left) {
      next.loading = { level, done: 0 };
    }
  }
  if (next.loading) {
    const { level: arriving, done } = next.loading;
    const now = done + dt / wait(arriving);
    if (now >= 1) next.pieces.push(arriving);
    next.loading = now >= 1 ? null : { level: arriving, done: now };
  }

  // Play.
  if (next.stalled) {
    next.waited += dt;
    next.stalled = inHand(next) < (next.showing === null ? PIECE : RESTART);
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
