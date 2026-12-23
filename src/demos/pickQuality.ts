export interface Quality {
  name: string;
  mbps: number;
}

const SAFETY = 0.8; // never plan on the full speed, it won't last
const LOW = 1.5; // with less video than this in hand, be careful

/** Picks the quality of the next piece of video. The ladder goes up. */
export function pickQuality<Q extends Quality>(
  ladder: Q[],
  speed: number,
  secondsInHand: number
) {
  const budget = speed * (secondsInHand < LOW ? SAFETY / 2 : SAFETY);
  return ladder.findLast(({ mbps }) => mbps <= budget) ?? ladder[0];
}
