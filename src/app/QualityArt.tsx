import type { CSSProperties } from "react";
import styles from "./quality.module.css";

/** `soft` is how blurred the picture is at that quality, in pixels. */
const QUALITIES = [
  { name: "240p", soft: 7 },
  { name: "480p", soft: 3.5 },
  { name: "1080p", soft: 1.2 },
  { name: "4K", soft: 0 },
];

function Picture({ name, soft, better }: (typeof QUALITIES)[number] & { better?: boolean }) {
  return (
    <span className={`${styles.picture} ${better ? styles.better : ""}`}>
      <svg style={{ "--soft": `${soft}px` } as CSSProperties}>
        <use href="#game" />
      </svg>
      <b>{name}</b>
    </span>
  );
}

/** One picture in four qualities, for the door to the player. Under a hand the
 *  connection drops, and all of it goes back to the lowest one. */
export function QualityArt() {
  return (
    <span className={styles.strips} aria-hidden="true">
      <svg width="0" height="0" className={styles.source}>
        <symbol id="game" viewBox="0 0 400 300" preserveAspectRatio="xMaxYMid slice">
          <path d="M-60-60h520v420H-60z" fill="var(--ch-watch)" />
          <circle cx="262" cy="78" r="30" fill="var(--pl-pop)" />
          <path
            d="M-60 236v-52q52-96 116 0 58-112 124 0 60-104 122 0 58-100 118 0 30-46 60 0v52z"
            fill="var(--pl-paper)"
          />
          <path
            d="M-60 262v-30q38-74 82 0 44-86 92 0 42-78 88 0 46-84 92 0 42-76 86 0 40-70 80 0v30z"
            fill="var(--ch-stream)"
          />
          <path
            d="M-60 252h520v110H-60zM40 222h15v34H40zM345 222h15v34h-15z"
            fill="var(--pl-ink)"
          />
          <path d="M40 231h15v6H40zM345 231h15v6h-15z" fill="var(--pl-paper)" />
          <circle
            cx="352"
            cy="172"
            r="21"
            fill="var(--ch-expense)"
            stroke="var(--pl-ink)"
            strokeWidth="5"
          />
          <path
            d="M355 164v7M364 164v7"
            stroke="var(--pl-ink)"
            strokeWidth="5"
            strokeLinecap="round"
          />
        </symbol>
      </svg>
      {QUALITIES.map((quality, i) => (
        <span
          key={quality.name}
          className={styles.strip}
          style={{ "--i": i } as CSSProperties}
        >
          <Picture {...QUALITIES[0]} />
          {i > 0 && <Picture {...quality} better />}
        </span>
      ))}
    </span>
  );
}
