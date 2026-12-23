"use client";

import type { CSSProperties } from "react";
import { useClip } from "@/components/motion/useClip";
import styles from "./stories.module.css";

const LENGTH = 15;
const ROWS = [0, 1, 2, 3, 4];

// When each request starts and ends, and which rows of the page it brings.
// Only the 15 and the 1 are measured; the steps inside them are illustrative.
const SIDES = [
  {
    name: "Before",
    shown: 15,
    layout: 15,
    requests: [
      { label: "Layout and every video", from: 0, to: 15, rows: ROWS },
    ],
  },
  {
    name: "After",
    shown: 1,
    layout: 0.4,
    requests: [
      { label: "Layout", from: 0, to: 0.4, rows: [] },
      { label: "What's on screen", from: 0.4, to: 1, rows: [0, 1] },
      { label: "Next rows, in the background", from: 1, to: 3.5, rows: [2, 3] },
      { label: "The rest", from: 3.5, to: 6, rows: [4] },
    ],
  },
];

/** The same page loading the old way and the new way, side by side. */
export function LoadingDemo() {
  const { box, at, running, ended, toggle } = useClip<HTMLDivElement>({
    length: LENGTH,
    still: LENGTH,
    speed: 2.5,
  });

  return (
    <figure ref={box} className={styles.loading}>
      <div className={styles.sides}>
        {SIDES.map(({ name, shown, layout, requests }) => (
          <div key={name} className={styles.side}>
            <p className={styles.clock} data-running={at < shown || undefined}>
              <span>{name}</span>
              <b>{Math.min(at, shown).toFixed(1)} s</b>
            </p>
            <div className={styles.page} aria-hidden="true">
              {ROWS.map((row) => {
                const request = requests.find(({ rows }) =>
                  (rows as number[]).includes(row)
                )!;
                const state =
                  at >= request.to ? "full" : at >= layout ? "empty" : "blank";
                return (
                  <span key={row} data-state={state}>
                    <i />
                    <i />
                    <i />
                    <i />
                  </span>
                );
              })}
              <b>Screen ends here</b>
            </div>
            <ul className={styles.requests}>
              {requests.map(({ label, from, to }) => {
                const done = Math.min(Math.max((at - from) / (to - from), 0), 1);
                return (
                  <li key={label}>
                    {label}
                    <span
                      style={
                        {
                          "--from": from / LENGTH,
                          "--size": (to - from) / LENGTH,
                          "--done": done,
                        } as CSSProperties
                      }
                    />
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
      <figcaption>
        The clocks stop when the first videos show. Played 2.5 times faster than
        real life, and the steps inside the last second are illustrative.
        <button type="button" onClick={toggle}>
          {running ? "Pause" : ended ? "Load both again" : "Play"}
        </button>
      </figcaption>
    </figure>
  );
}
