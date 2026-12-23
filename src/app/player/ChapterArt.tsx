"use client";

import { type CSSProperties, useState } from "react";
import styles from "./player.module.css";

// Each drawing is a function of the time, in seconds, since its chapter began.
// That is what lets the timeline scrub it backwards and forwards like a video.
interface ArtProps {
  at: number;
}

const ramp = (at: number, from: number, to: number) =>
  Math.min(Math.max((at - from) / (to - from), 0), 1);

const easeOut = (x: number) => 1 - (1 - x) ** 3;

const enter = (at: number, from: number) =>
  ({
    "--in": easeOut(ramp(at, from, from + 0.5)),
    visibility: at > from ? "visible" : "hidden",
  }) as CSSProperties;

const requests = [
  { name: "Cab to client office", from: 1, done: 2.4, approved: true },
  { name: "Same receipt twice", from: 3.4, done: 5, approved: false },
  { name: "Flight for a site visit", from: 6, done: 7.4, approved: true },
];

export function ExpenseArt({ at }: ArtProps) {
  return (
    <div className={styles.cards} aria-hidden="true">
      <div className={styles.card}>
        <span>Virtual card</span>
        <i />
      </div>
      {requests.map(({ name, from, done, approved }) => (
        <p key={name} className={styles.enter} style={enter(at, from)}>
          <span>{name}</span>
          {at < done ? (
            <b>Checking</b>
          ) : (
            <b className={approved ? styles.approved : styles.review}>
              {approved ? "Approved" : "Needs review"}
            </b>
          )}
        </p>
      ))}
    </div>
  );
}

export function StreamArt({ at }: ArtProps) {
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
          className={slow ? styles.soft : undefined}
          viewBox="0 20 300 330"
          preserveAspectRatio="xMidYMin slice"
          aria-hidden="true"
        >
          <path d="M0 44h300" stroke="#7a2408" strokeWidth="7" />
          <g
            className={styles.sway}
            style={{ "--turn": `${Math.sin(at * 1.6) * 5}deg` } as CSSProperties}
          >
            <g
              fill="none"
              stroke="#7a2408"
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
              fill="#f3c2a4"
            />
            <path d="M150 104v206" stroke="#f3c2a4" strokeWidth="3" />
            <g fill="#c2380c">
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
  { label: "After", seconds: 1 },
  { label: "Before", seconds: 15 },
];

export function WatchArt({ at }: ArtProps) {
  return (
    <div className={styles.race} aria-hidden="true">
      {loads.map(({ label, seconds }) => {
        const loaded = at >= seconds;
        return (
          <div key={label}>
            <svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMax slice">
              <rect width="320" height="180" fill="#06222b" />
              {loaded ? (
                <>
                  <rect width="320" height="180" fill="#0f5d73" />
                  <circle cx="262" cy="66" r="17" fill="#ffd166" />
                  <path
                    d="M0 146 60 94l46 36 64-76 56 65 40-32 54 43v50H0z"
                    fill="#0a3f4f"
                  />
                  <path d="M0 158h320v22H0z" fill="#06222b" />
                  <circle
                    className={styles.runner}
                    cx="70"
                    cy="147"
                    r="11"
                    fill="#f58a5b"
                    style={
                      {
                        "--jump": `${-44 * Math.abs(Math.sin(at * 2.4))}px`,
                      } as CSSProperties
                    }
                  />
                </>
              ) : (
                <path
                  className={styles.spinner}
                  d="M160 66a24 24 0 1 1-24 24"
                  fill="none"
                  stroke="#7cc6d6"
                  strokeWidth="6"
                  strokeLinecap="round"
                  style={{ "--turn": `${at * 300}deg` } as CSSProperties}
                />
              )}
            </svg>
            <p>
              <span>{label}</span>
              <b>{Math.min(at, seconds).toFixed(1)} s</b>
              <span>{loaded ? "Playing" : "Loading"}</span>
            </p>
          </div>
        );
      })}
      <p className={styles.real}>Both timers run in real time.</p>
    </div>
  );
}
