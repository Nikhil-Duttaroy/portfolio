"use client";

import { useState } from "react";
import styles from "./player.module.css";

export function StreamArt() {
  const [added, setAdded] = useState(false);

  return (
    <div className={styles.phone}>
      <svg viewBox="0 0 300 392" aria-hidden="true">
        <path d="M0 44h300" stroke="#7a2408" strokeWidth="7" />
        <g fill="none" stroke="#7a2408" strokeWidth="5" strokeLinecap="round">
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
      </svg>
      <div className={styles.product}>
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
  );
}

export function WatchArt() {
  return (
    <div className={styles.monitor} aria-hidden="true">
      <svg viewBox="0 0 480 250">
        <rect width="480" height="250" rx="8" fill="#0f5d73" />
        <path
          d="M0 200 90 130l70 50 95-105 85 90 60-45 80 60v70H0z"
          fill="#0a3f4f"
        />
        <circle cx="380" cy="62" r="24" fill="#ffd166" />
        <path d="M212 96v58l50-29z" fill="#f3f8f8" />
      </svg>
      <p>
        <b>Live</b>
        <span>Quality: auto, 4K</span>
      </p>
    </div>
  );
}

export function ExpenseArt() {
  return (
    <div className={styles.cards} aria-hidden="true">
      <div className={styles.card}>
        <span>Virtual card</span>
        <i />
      </div>
      <p>
        <span>Cab to client office</span>
        <b className={styles.approved}>Approved</b>
      </p>
      <p>
        <span>Same receipt twice</span>
        <b className={styles.review}>Needs review</b>
      </p>
    </div>
  );
}
