"use client";

import Link from "next/link";
import {
  type CSSProperties,
  type KeyboardEvent,
  useEffect,
  useRef,
  useState,
} from "react";
import { links, type ProjectId, projects, teamSize } from "@/content/profile";
import { ExpenseArt, StreamArt, WatchArt } from "./ChapterArt";
import styles from "./player.module.css";

const ORDER: ProjectId[] = ["stream", "watch", "expense"];
const ART = { stream: StreamArt, watch: WatchArt, expense: ExpenseArt };
const chapters = ORDER.map((id) => projects.find((p) => p.id === id)!);

const LENGTH = 100; // timeline units per chapter
const END = LENGTH * chapters.length;
const TICK = 80; // ms per unit, so a chapter plays for 8 seconds
const OPENING = 20; // where a chapter button lands, just inside the chapter

export function CareerPlayer() {
  const [time, setTime] = useState(0);
  const [wantsPlay, setWantsPlay] = useState(false);
  const playButton = useRef<HTMLButtonElement>(null);

  const playing = wantsPlay && time < END;
  const ended = time >= END;
  const poster = time === 0 && !playing;
  const index = Math.min(Math.floor(time / LENGTH), chapters.length - 1);
  const chapter = poster || ended ? null : chapters[index];
  const Art = chapter && ART[chapter.id];

  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(
      () => setTime((t) => Math.min(t + 1, END)),
      TICK
    );
    return () => clearInterval(timer);
  }, [playing]);

  const seek = (to: number) => {
    setWantsPlay(false);
    setTime(to);
  };

  const togglePlay = () => {
    if (ended) setTime(0);
    setWantsPlay(!playing);
  };

  // The big buttons leave the page once pressed, so keyboard focus moves to
  // the one that stays.
  const playFromFrame = () => {
    togglePlay();
    playButton.current?.focus();
  };

  // One arrow press moves a whole chapter instead of 1/300th of the timeline.
  const onKeyDown = (event: KeyboardEvent) => {
    const step = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[
      event.key
    ];
    if (!step) return;
    event.preventDefault();
    const from = poster ? -1 : ended ? chapters.length : index;
    const next = from + step;
    if (next < 0) seek(0);
    else if (next >= chapters.length) seek(END);
    else seek(next * LENGTH + OPENING);
  };

  const position = chapter
    ? `Chapter ${index + 1} of ${chapters.length}: ${chapter.name}`
    : ended
      ? "The end"
      : "The start";

  return (
    <section aria-label="Career player" className={styles.playerWrap}>
      <div
        className={styles.player}
        data-chapter={chapter?.id ?? (ended ? "end" : "poster")}
      >
        <div className={styles.frame}>
          <div className={poster ? styles.poster : styles.hidden}>
            <h1>I build video players, so here is my career in one.</h1>
            <p>
              I&apos;m Nikhil Duttaroy, a frontend engineer leading a team of{" "}
              {teamSize} at Juspay. Before that I spent three years on shoppable video
              and live streaming at Reliance Jio.
            </p>
          </div>

          {poster && (
            <button
              type="button"
              className={styles.bigPlay}
              onClick={playFromFrame}
              aria-label="Play my career"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M8.5 5.5v13L19 12z" fill="currentColor" />
              </svg>
            </button>
          )}

          {chapter && Art && (
            <>
              <div className={styles.text}>
                <div>
                  <p className={styles.where}>
                    {chapter.company}, {chapter.dates}
                  </p>
                  <h2>{chapter.name}</h2>
                </div>
                <div>
                  <p className={styles.line}>{chapter.short}</p>
                  <Link
                    href={`/profile#${chapter.id}`}
                    className={styles.action}
                  >
                    Read more about it
                  </Link>
                </div>
              </div>
              <div className={styles.art}>
                <Art />
              </div>
            </>
          )}

          {ended && (
            <div className={styles.end}>
              <h2>Want to be in the next chapter?</h2>
              <div>
                <a href={links.call} className={styles.action}>
                  Book a 30-minute call
                </a>
                <button
                  type="button"
                  className={styles.again}
                  onClick={playFromFrame}
                >
                  Watch again
                </button>
              </div>
            </div>
          )}
        </div>

        <div className={styles.controls}>
          <div className={styles.bar}>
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
              max={END}
              value={time}
              onChange={(event) => seek(Number(event.target.value))}
              onKeyDown={onKeyDown}
              aria-label="Career timeline"
              aria-valuetext={position}
              style={{ "--played": `${(time / END) * 100}%` } as CSSProperties}
            />
          </div>
          <div className={styles.chapters}>
            {chapters.map((c, i) => (
              <button
                key={c.id}
                type="button"
                data-chapter={c.id}
                aria-pressed={c === chapter}
                onClick={() => seek(i * LENGTH + OPENING)}
              >
                <strong>{c.name}</strong>
                <span>{c.result}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
      <p className={styles.note}>
        The pictures in the player are drawings, not screenshots.
      </p>
    </section>
  );
}
