"use client";

import { type CSSProperties, useState } from "react";
import type { ProjectId } from "@/content/profile";
import styles from "./chapters.module.css";

// Each drawing is a function of the time, in seconds, since it began. That is
// what lets a timeline scrub it backwards and forwards like a video.
interface ArtProps {
  at: number;
  /** Nobody has pressed play yet. */
  resting?: boolean;
}

const ramp = (at: number, from: number, to: number) =>
  Math.min(Math.max((at - from) / (to - from), 0), 1);

const easeOut = (x: number) => 1 - (1 - x) ** 4;

const enter = (at: number, from: number) =>
  ({
    "--in": easeOut(ramp(at, from, from + 0.7)),
    visibility: at > from ? "visible" : "hidden",
  }) as CSSProperties;

const requests = [
  { name: "Cab to client office", from: 1, done: 2.4, approved: true },
  { name: "Same receipt twice", from: 3.4, done: 5, approved: false },
  { name: "Flight for a site visit", from: 6, done: 7.4, approved: true },
];

function ExpenseArt({ at }: ArtProps) {
  return (
    <div className={styles.cards} aria-hidden="true">
      <div className={styles.card}>
        <div>
          <span>Virtual card</span>
          <span>Limit ₹20,000</span>
        </div>
        <i />
        <div>
          <span>Nikhil Duttaroy</span>
          <span>•••• 2046</span>
        </div>
      </div>
      {requests.map(({ name, from, done, approved }) => (
        <p key={name} className={styles.enter} style={enter(at, from)}>
          <span>{name}</span>
          {at < done ? (
            <b key="checking">Checking</b>
          ) : (
            <b
              key="done"
              className={`${styles.verdict} ${approved ? styles.approved : styles.review}`}
            >
              {approved ? "Approved" : "Needs review"}
            </b>
          )}
        </p>
      ))}
    </div>
  );
}

function StreamArt({ at }: ArtProps) {
  const [added, setAdded] = useState(false);
  const bundle = 100 - 90 * easeOut(ramp(at, 5.5, 7.5));
  // The connection drops for a moment and the picture adapts, then recovers.
  const slow = at > 2.4 && at < 4.6;

  return (
    <div className={styles.stream}>
      <div className={styles.phone}>
        <p className={styles.quality} aria-hidden="true">
          <svg viewBox="0 0 18 14" width="18" height="14">
            {[5, 9.5, 14].map((height, bar) => (
              <rect
                key={height}
                x={bar * 6.5}
                y={14 - height}
                width="5"
                height={height}
                rx="1"
                fill="currentColor"
                opacity={slow && bar > 0 ? 0.3 : 1}
              />
            ))}
          </svg>
          {slow ? "480p" : "4K"}
        </p>
        <svg
          className={`${styles.picture} ${slow ? styles.soft : ""}`}
          viewBox="0 20 300 330"
          preserveAspectRatio="xMidYMin slice"
          aria-hidden="true"
        >
          <path d="M0 44h300" stroke="var(--art-line)" strokeWidth="7" />
          <g
            className={styles.sway}
            style={{ "--turn": `${Math.sin(at * 1.6) * 5}deg` } as CSSProperties}
          >
            <g
              fill="none"
              stroke="var(--art-line)"
              strokeWidth="5"
              strokeLinecap="round"
            >
              <path d="M150 44c-16-22 14-34 14-14 0 12-14 12-14 30v10" />
              <path d="M150 66 92 98h116z" strokeLinejoin="round" />
            </g>
            <path
              d="M112 88 60 112 30 190l40 16 16-34v138h128V172l16 34 40-16-30-78-52-24c-8 20-68 20-76 0z"
              fill="#ffffff"
            />
            <path
              d="M112 88c8 20 68 20 76 0l-14-6c-8 12-40 12-48 0z"
              fill="var(--art-soft)"
            />
            <path d="M150 104v206" stroke="var(--art-soft)" strokeWidth="3" />
            <g fill="var(--art-line)">
              <circle cx="150" cy="140" r="4" />
              <circle cx="150" cy="180" r="4" />
              <circle cx="150" cy="220" r="4" />
            </g>
          </g>
        </svg>
        <div
          className={`${styles.product} ${styles.enter}`}
          style={enter(at, 1.4)}
        >
          <span>Linen shirt</span>
          <button
            type="button"
            aria-pressed={added}
            onClick={() => setAdded(!added)}
          >
            {added ? "In your cart" : "Add to cart"}
          </button>
        </div>
      </div>
      <div className={styles.bundle} aria-hidden="true">
        <p>
          <span>Bundle size</span>
          <b>{Math.round(bundle)}%</b>
        </p>
        <i style={{ width: `${bundle}%` }} />
      </div>
    </div>
  );
}

const loads = [
  { label: "Before", seconds: 15 },
  { label: "After", seconds: 1 },
];

// Subtitles for the wait: what brought the time down.
const captions = [
  { from: 0, text: "Both timers run in real time." },
  { from: 3, text: "First, I restructured the page." },
  { from: 6.5, text: "Then I lazy-loaded what's off screen." },
  { from: 10, text: "The rest loads in the background." },
  { from: 13, text: "The old version is still loading." },
  { from: 15, text: "That was the wait before." },
];

function WatchArt({ at, resting = false }: ArtProps) {
  // At rest it shows the two results, not a moment halfway.
  const hidden = resting ? styles.unseen : undefined;

  return (
    <div className={styles.race} aria-hidden="true">
      {loads.map(({ label, seconds }) => {
        const loaded = at >= seconds;
        return (
          <div key={label}>
            <svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMax slice">
              <rect width="320" height="180" fill="var(--pl-ink)" />
              {loaded ? (
                <g className={styles.enter} style={enter(at, seconds - 0.01)}>
                  <rect width="320" height="180" fill="var(--art-sky)" />
                  <circle cx="234" cy="58" r="17" fill="var(--pl-pop)" />
                  <path
                    d="M0 146 60 94l46 36 64-76 56 65 40-32 54 43v50H0z"
                    fill="var(--art-hill)"
                  />
                  <path d="M0 158h320v22H0z" fill="var(--pl-ink)" />
                  <circle
                    className={styles.runner}
                    cx="96"
                    cy="147"
                    r="11"
                    fill="var(--ch-stream)"
                    style={
                      {
                        "--jump": `${-44 * Math.abs(Math.sin(at * 2.4))}px`,
                      } as CSSProperties
                    }
                  />
                </g>
              ) : (
                <path
                  className={styles.spinner}
                  d="M160 66a24 24 0 1 1-24 24"
                  fill="none"
                  stroke="var(--ch-watch)"
                  strokeWidth="6"
                  strokeLinecap="round"
                  style={{ "--turn": `${at * 300}deg` } as CSSProperties}
                />
              )}
            </svg>
            <p>
              <span>{label}</span>
              <b>{(resting ? seconds : Math.min(at, seconds)).toFixed(1)} s</b>
              <span className={hidden}>{loaded ? "Playing" : "Loading"}</span>
            </p>
          </div>
        );
      })}
      <p className={`${styles.caption} ${hidden ?? ""}`}>
        {captions.findLast(({ from }) => at >= from)?.text}
      </p>
    </div>
  );
}

/** `length` is in seconds. `still` is the moment to show when nothing is
 *  playing, and `from` is where it starts by itself. */
export const SCENES = [
  // This one starts with two requests already there, so it never looks empty.
  { id: "expense", length: 10, still: 8.5, from: 5, Art: ExpenseArt },
  { id: "stream", length: 10, still: 8, from: 0, Art: StreamArt },
  { id: "watch", length: 17, still: 5, from: 0, Art: WatchArt },
] satisfies {
  id: ProjectId;
  length: number;
  still: number;
  from: number;
  Art: unknown;
}[];
