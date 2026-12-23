"use client";

import Link from "next/link";
import { type CSSProperties, type ReactNode, useEffect, useState } from "react";
import { WatchArt } from "@/components/chapters/ChapterArt";
import { useFrames } from "@/components/motion/useFrames";
import styles from "./entry.module.css";

// The film's last chapter starts 20 seconds in and runs for 17.
const [START, LENGTH] = [20, 17];
// At rest the old page is about to appear, so its clock reads the 15 seconds
// in the headline.
const STILL = 14.96;
// Nothing should move for more than five seconds unless a visitor asks for it.
const FROM = STILL - 5;

const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/** The door to the player, with a moment from its film. The clip runs up to the
 *  still on a first arrival, and goes round for as long as a hand is on it. */
export function PlayerDoor({
  className,
  style,
  children,
}: {
  className: string;
  style: CSSProperties;
  children: ReactNode;
}) {
  const [at, setAt] = useState(STILL);
  const [held, setHeld] = useState(false);
  useFrames(held || at < STILL, (seconds) =>
    setAt((t) => {
      if (!held) return Math.min(t + seconds, STILL);
      return t + seconds < LENGTH ? t + seconds : FROM;
    })
  );

  useEffect(() => {
    const back = "visited" in document.documentElement.dataset;
    if (!back && !calm()) setAt(FROM);
  }, []);

  const play = () => setHeld(!calm());
  const rest = () => {
    setHeld(false);
    setAt((t) => Math.max(t, STILL));
  };

  return (
    <Link
      href="/player#play"
      className={className}
      style={style}
      onPointerEnter={play}
      onPointerLeave={rest}
      onFocus={play}
      onBlur={rest}
    >
      {children}
      <div className={styles.film} aria-hidden="true">
        <div className={styles.frame}>
          <WatchArt at={at} small />
        </div>
        <div className={styles.bar}>
          <svg viewBox="0 0 24 24">
            <path d="M7 4v16l13-8z" fill="currentColor" />
          </svg>
          <span
            className={styles.track}
            style={
              { "--played": (START + at) / (START + LENGTH) } as CSSProperties
            }
          />
          <span>JioGames Watch</span>
        </div>
      </div>
    </Link>
  );
}
