/** Settings for hls.js, with
 *  example values. */
export const hlsConfig = {
  // Open on this one. 0 is lowest.
  startLevel: 2,

  // Stay on a quality that needs
  // under 80% of the connection.
  abrBandWidthFactor: 0.8,

  // Go up to one that needs
  // under 60%.
  abrBandWidthUpFactor: 0.6,

  // Seconds of video to keep ready.
  maxBufferLength: 4,
};
