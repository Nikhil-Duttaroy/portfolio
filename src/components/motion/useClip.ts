"use client";

import { useEffect, useRef, useState } from "react";
import { useFrames } from "./useFrames";

interface Clip {
  /** How long it runs, in its own seconds. */
  length: number;
  /** The moment to show when nothing plays: before scripts load, or when the
   *  visitor prefers less motion. */
  still: number;
  /** Where it starts by itself. "Play again" always starts from the top. */
  from?: number;
  /** How many of its seconds pass in a real one. */
  speed?: number;
}

/** A clock for a drawing. It gets ready before the drawing is in view, plays
 *  once it is, waits while it is out of sight and holds the last frame. The
 *  visitor can pause it or play it again. */
export function useClip<T extends HTMLElement>({
  length,
  still,
  from = 0,
  speed = 1,
}: Clip) {
  const box = useRef<T>(null);
  const held = useRef(false); // the visitor pressed pause
  const [at, setAt] = useState(still);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const element = box.current;
    if (!element || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    setAt(from);
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!held.current) setPlaying(entry.isIntersecting);
      },
      { threshold: 0.5 }
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [from]);

  const running = playing && at < length;
  useFrames(running, (seconds) =>
    setAt((t) => Math.min(t + seconds * speed, length))
  );

  const toggle = () => {
    held.current = running;
    if (at >= length) setAt(0);
    setPlaying(!running);
  };

  return { box, at, running, ended: at >= length, toggle };
}
