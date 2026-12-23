"use client";

import Link from "next/link";
import {
  type CSSProperties,
  type KeyboardEvent,
  memo,
  useEffect,
  useRef,
  useState,
} from "react";
import { SCENES } from "@/components/chapters/ChapterArt";
import { useFrames } from "@/components/motion/useFrames";
import { links, projects, teamSize } from "@/content/profile";
import styles from "./player.module.css";

const chapters = SCENES.map((scene, i) => ({
  ...projects.find((project) => project.id === scene.id)!,
  ...scene,
  start: SCENES.slice(0, i).reduce((sum, { length }) => sum + length, 0),
}));

const END = SCENES.reduce((sum, { length }) => sum + length, 0);

type SceneId = (typeof chapters)[number]["id"] | "poster" | "end";
const ORDER: SceneId[] = ["poster", ...chapters.map(({ id }) => id), "end"];

interface Layer {
  key: number;
  scene: SceneId;
  /** Which side it comes in from: later chapters from the right. */
  from: "right" | "left";
}

const TITLE = "I build video players, so here is my career in one.";
const SLIDE = 1000; // a little longer than the slide in the styles

const clock = (seconds: number) =>
  `0:${String(Math.floor(seconds)).padStart(2, "0")}`;

// A range thumb travels between 12px from each end, so marks on the track do too.
const onTrack = (seconds: number) =>
  `calc(12px + (100% - 24px) * ${(seconds / END).toFixed(4)})`;

export function CareerPlayer() {
  const [time, setTime] = useState(0);
  const [wantsPlay, setWantsPlay] = useState(false);
  const [scrubbing, setScrubbing] = useState(false);
  const player = useRef<HTMLDivElement>(null);
  const playButton = useRef<HTMLButtonElement>(null);

  const playing = wantsPlay && time < END;
  const running = playing && !scrubbing;
  const ended = time >= END;
  const poster = time === 0 && !playing;
  const index = chapters.findLastIndex(({ start }) => time >= start);
  const chapter = poster || ended ? null : chapters[index];
  const scene: SceneId = poster ? "poster" : (chapter?.id ?? "end");

  // The picture is a stack: a new scene slides in over the last one, which
  // stays in place underneath until it is covered.
  const [stack, setStack] = useState<Layer[]>([
    { key: 0, scene: "poster", from: "right" },
  ]);
  const top = stack[stack.length - 1];
  if (top.scene !== scene) {
    const later = ORDER.indexOf(scene) > ORDER.indexOf(top.scene);
    setStack([
      ...stack.slice(-2),
      { key: top.key + 1, scene, from: later ? "right" : "left" },
    ]);
  }

  useEffect(() => {
    const timer = setTimeout(() => setStack((all) => all.slice(-1)), SLIDE);
    return () => clearTimeout(timer);
  }, [top.key]);

  useFrames(running, (seconds) => setTime((t) => Math.min(t + seconds, END)));

  // The front page's door says "play", so the click that opened this page also
  // starts the film, once the door has finished growing.
  useEffect(() => {
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (window.location.hash !== "#play" || calm) return;
    const timer = setTimeout(() => setWantsPlay(true), 1100);
    return () => clearTimeout(timer);
  }, []);

  const togglePlay = () => {
    if (ended) setTime(0);
    setWantsPlay(!playing);
  };

  const playChapter = (start: number, still: number) => {
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    setTime(calm ? start + still : start);
    setWantsPlay(!calm);
  };

  // The big buttons leave the page once pressed, so keyboard focus moves to
  // the one that stays. The scroll is separate: focusing alone would centre
  // the small button on a phone and push the picture off the screen.
  const playFromFrame = () => {
    togglePlay();
    playButton.current?.focus({ preventScroll: true });
    player.current?.scrollIntoView({ block: "nearest" });
  };

  // On the timeline, an arrow moves a whole chapter and space plays or pauses.
  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === " ") {
      event.preventDefault();
      togglePlay();
      return;
    }
    const step = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[
      event.key
    ];
    if (!step) return;
    event.preventDefault();
    const from = poster ? -1 : ended ? chapters.length : index;
    const next = from + step;
    if (next < 0) setTime(0);
    else if (next >= chapters.length) setTime(END);
    else setTime(chapters[next].start + (playing ? 0 : chapters[next].still));
  };

  const position = chapter
    ? `Chapter ${index + 1} of ${chapters.length}: ${chapter.name}`
    : ended
      ? "The end"
      : "The start";

  return (
    <section aria-label="Career player" className={styles.playerWrap}>
      <div
        ref={player}
        className={styles.player}
        data-chapter={scene}
      >
        <div className={styles.frame}>
          {!poster && <h1 className={styles.hidden}>{TITLE}</h1>}
          {stack.map((layer) => {
            const covered = layer !== top;
            return (
              <div
                key={layer.key}
                className={styles.layer}
                data-chapter={layer.scene}
                data-from={layer.key ? layer.from : undefined}
                data-covered={covered ? top.from : undefined}
                inert={covered}
                aria-hidden={covered || undefined}
              >
                <Scene
                  scene={layer.scene}
                  at={time - (chapter?.start ?? 0)}
                  covered={covered}
                  onPlay={playFromFrame}
                />
              </div>
            );
          })}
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
              step={0.01}
              value={time}
              onChange={(event) => setTime(Number(event.target.value))}
              onPointerDown={() => setScrubbing(true)}
              onPointerUp={() => setScrubbing(false)}
              onPointerCancel={() => setScrubbing(false)}
              onKeyDown={onKeyDown}
              aria-label="Career timeline"
              aria-valuetext={position}
              style={
                {
                  "--played": onTrack(time),
                  "--cut1": onTrack(chapters[1].start),
                  "--cut2": onTrack(chapters[2].start),
                } as CSSProperties
              }
            />
            <span className={styles.clock}>
              {clock(time)} / {clock(END)}
            </span>
          </div>
          <div className={styles.chapters}>
            {chapters.map((c) => (
              <button
                key={c.id}
                type="button"
                data-chapter={c.id}
                aria-pressed={c === chapter}
                onClick={() => playChapter(c.start, c.still)}
              >
                <strong>{c.name}</strong>
                <span>{c.result}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
      <p className={styles.note}>
        The pictures in the player are drawings. Real screens from Jio are{" "}
        <Link href="/profile#stream">in the profile</Link>.
      </p>
    </section>
  );
}

interface SceneProps {
  scene: SceneId;
  at: number;
  covered: boolean;
  onPlay: () => void;
}

/** One scene of the player. A covered scene keeps the frame it was left on. */
const Scene = memo(
  function Scene({ scene, at, onPlay }: SceneProps) {
    if (scene === "poster") {
      return (
        <>
          <div className={styles.poster}>
            <h1>{TITLE}</h1>
            <p>
              I&apos;m Nikhil Duttaroy, a frontend engineer leading a team of{" "}
              {teamSize} at Juspay. Before that I spent three years on shoppable
              video and live streaming at Reliance Jio.
            </p>
          </div>
          <button
            type="button"
            className={styles.bigPlay}
            onClick={onPlay}
            aria-label="Play my career"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M8.5 5.5v13L19 12z" fill="currentColor" />
            </svg>
          </button>
        </>
      );
    }

    if (scene === "end") {
      return (
        <div className={styles.end}>
          <h2>Want to be in the next chapter?</h2>
          <div>
            <a href={links.call} className={styles.action}>
              Book a 30-minute call
            </a>
            <button type="button" className={styles.again} onClick={onPlay}>
              Watch again
            </button>
          </div>
        </div>
      );
    }

    const chapter = chapters.find(({ id }) => id === scene)!;
    return (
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
            <p className={styles.more}>
              <Link href={`/profile#${chapter.id}`} className={styles.action}>
                Read more about it
              </Link>
              {chapter.url && (
                <a href={chapter.url} className={styles.visit}>
                  Visit the site
                </a>
              )}
            </p>
          </div>
        </div>
        <div className={styles.art}>
          <chapter.Art at={at} />
        </div>
      </>
    );
  },
  (_, next) => next.covered
);
