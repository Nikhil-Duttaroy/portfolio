interface Factors {
  abrBandWidthFactor: number;
  abrBandWidthUpFactor: number;
}

interface Moment {
  /** The connection, in Mbps. */
  speed: number;
  /** Seconds of video that are ready to play. */
  inHand: number;
  /** The level of the piece before. */
  last: number;
  /** How many seconds of video a piece holds. */
  piece: number;
}

/** What hls.js decides before each piece of video, in short: take the best
 *  level that leaves room on the connection and arrives before the video in
 *  hand runs out. Going up needs more room than staying. */
export function pickLevel(
  bitrates: number[],
  factors: Factors,
  { speed, inHand, last, piece }: Moment
) {
  const best = (patience: number) =>
    bitrates.findLastIndex((mbps, level) => {
      const { abrBandWidthFactor: stay, abrBandWidthUpFactor: up } = factors;
      const room = speed * (level > last ? up : stay);
      return mbps <= room && (mbps * piece) / room < patience;
    });

  const level = best(inHand);
  // If nothing arrives in time there is a wait anyway, of one piece at most.
  return level < 0 ? Math.max(best(inHand + piece), 0) : level;
}
