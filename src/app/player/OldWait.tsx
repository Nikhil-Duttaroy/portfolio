"use client";

import Link from "next/link";
import { type CSSProperties, type KeyboardEvent, useRef, useState } from "react";
import { SCENES } from "@/components/chapters/ChapterArt";
import { useFrames } from "@/components/motion/useFrames";
import shell from "@/components/view/view.module.css";
import styles from "./player.module.css";

const { Art, length, still } = SCENES.find(({ id }) => id === "watch")!;

const clock = (seconds: number) =>
  `0:${String(Math.floor(seconds)).padStart(2, "0")}`;

// A second at a time, so the arrow keys get somewhere.
const ARROWS: Record<string, number> = {
  ArrowRight: 1,
  ArrowUp: 1,
  ArrowLeft: -1,
  ArrowDown: -1,
};

/** The load I shortened, in real time: how it was, next to how it became. */
export function OldWait() {
  const [time, setTime] = useState(0);
  const [wantsPlay, setWantsPlay] = useState(false);
  const [scrubbing, setScrubbing] = useState(false);
  const playButton = useRef<HTMLButtonElement>(null);

  const playing = wantsPlay && time < length;
  const untouched = time === 0 && !playing;

  useFrames(playing && !scrubbing, (seconds) =>
    setTime((t) => Math.min(t + seconds, length))
  );

  const togglePlay = () => {
    if (time >= length) setTime(0);
    setWantsPlay(!playing);
  };

  // The big button leaves once it's pressed, so keyboard focus moves to the one
  // that stays.
  const playFromPicture = () => {
    togglePlay();
    playButton.current?.focus({ preventScroll: true });
  };

  // On the timeline, space plays and pauses, as on any video.
  const onKeyDown = (event: KeyboardEvent) => {
    // Alt and an arrow is the browser's own shortcut.
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    const seconds = ARROWS[event.key];
    if (event.key !== " " && !seconds) return;
    event.preventDefault();
    if (seconds) setTime((t) => Math.min(Math.max(t + seconds, 0), length));
    else togglePlay();
  };

  return (
    <section className={`${shell.wrap} ${styles.wait}`}>
      <div className={styles.waitWords}>
        <h2>Now sit through the old wait</h2>
        <p>
          JioGames Watch took 15 seconds to show its main content, and I got it
          down to 1. This plays both in real time. The pictures are drawings.{" "}
          <Link href="/work#loading">Read how I fixed it</Link>
        </p>
      </div>
      <div className={styles.player}>
        {/* The buttons do the same for a keyboard. */}
        <div className={styles.frame} onClick={playFromPicture}>
          <Art at={untouched ? still : time} resting={untouched} />
          {untouched && (
            <button
              type="button"
              className={styles.bigPlay}
              aria-label="Play the old wait"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M8.5 5.5v13L19 12z" fill="currentColor" />
              </svg>
            </button>
          )}
        </div>
        <div className={styles.controls}>
          <button
            ref={playButton}
            type="button"
            onClick={togglePlay}
            className={styles.play}
            aria-label={playing ? "Pause" : "Play"}
          >
            <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
              <path
                d={playing ? "M6 4h4v16H6zM14 4h4v16h-4z" : "M8 4v16l13-8z"}
                fill="currentColor"
              />
            </svg>
          </button>
          <input
            type="range"
            min={0}
            max={length}
            step={0.01}
            value={time}
            onChange={(event) => setTime(Number(event.target.value))}
            onPointerDown={() => setScrubbing(true)}
            onPointerUp={() => setScrubbing(false)}
            onPointerCancel={() => setScrubbing(false)}
            onKeyDown={onKeyDown}
            aria-label="Timeline"
            aria-valuetext={`${Math.floor(time)} of ${length} seconds`}
            style={{ "--played": time / length } as CSSProperties}
          />
          <span className={styles.clock}>
            {clock(time)} / {clock(length)}
          </span>
        </div>
      </div>
    </section>
  );
}
