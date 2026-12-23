"use client";

import { useEffect, useRef, useState } from "react";

interface Clip {
  /** How long it runs, in its own seconds. */
  length: number;
  /** The moment to show when nothing plays: before scripts load, or when the
   *  visitor prefers less motion. */
  still: number;
  /** How many of its seconds pass in a real one. */
  speed?: number;
}

/** A clock for a drawing. It starts when the drawing comes into view, holds
 *  the last frame, and can be paused or played again. */
export function useClip<T extends HTMLElement>({
  length,
  still,
  speed = 1,
}: Clip) {
  const box = useRef<T>(null);
  const [at, setAt] = useState(still);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const element = box.current;
    if (!element || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setAt(0);
        setPlaying(entry.isIntersecting);
      },
      { threshold: 0.5 }
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const running = playing && at < length;

  useEffect(() => {
    if (!running) return;
    let last = performance.now();
    let frame = requestAnimationFrame(function step(now) {
      // The cap stops a jump when the visitor comes back from another tab.
      const passed = Math.min(Math.max(now - last, 0) / 1000, 0.25);
      last = now;
      setAt((t) => Math.min(t + passed * speed, length));
      frame = requestAnimationFrame(step);
    });
    return () => cancelAnimationFrame(frame);
  }, [running, length, speed]);

  const toggle = () => {
    if (at >= length) setAt(0);
    setPlaying(!running);
  };

  return { box, at, running, ended: at >= length, toggle };
}
