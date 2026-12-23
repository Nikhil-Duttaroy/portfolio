"use client";

import { useEffect, useRef } from "react";

/** Calls `tick` before every repaint while `running`, with the seconds that
 *  passed since the last one. */
export function useFrames(running: boolean, tick: (seconds: number) => void) {
  const latest = useRef(tick);
  useEffect(() => {
    latest.current = tick;
  });

  useEffect(() => {
    if (!running) return;
    let last = performance.now();
    let frame = requestAnimationFrame(function step(now) {
      // The cap stops a jump when the visitor comes back from another tab.
      const passed = Math.min(Math.max(now - last, 0) / 1000, 0.25);
      last = now;
      latest.current(passed);
      frame = requestAnimationFrame(step);
    });
    return () => cancelAnimationFrame(frame);
  }, [running]);
}
