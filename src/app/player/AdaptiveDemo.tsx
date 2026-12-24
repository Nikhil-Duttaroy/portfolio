"use client";

import {
  type CSSProperties,
  type ReactNode,
  useEffect,
  useRef,
  useState,
} from "react";
import { useSeen } from "@/components/motion/Seen";
import { watchView } from "@/components/motion/watchView";
import { hlsConfig } from "@/demos/hlsConfig";
import {
  fullness,
  inHand,
  LEVELS,
  openStream,
  readyStream,
  step,
  type Stream,
} from "./adaptive";
import { drawGame, readColours } from "./drawGame";
import styles from "./adaptive.module.css";

const PLACES = [
  { name: "In a lift", mbps: 0.5 },
  { name: "On a train", mbps: 3 },
  { name: "On office Wi-Fi", mbps: 40 },
];

/** A small adaptive player with the config it runs on. The connection and the
 *  download are pretend. The decisions are the ones hls.js would make. */
export function AdaptiveDemo({
  config,
  children,
}: {
  /** The config file as it looks for each start level. */
  config: ReactNode[];
  children: ReactNode;
}) {
  const [place, setPlace] = useState(PLACES[2]);
  const [startLevel, setStartLevel] = useState(hlsConfig.startLevel);
  const [adapt, setAdapt] = useState(true);
  const [paused, setPaused] = useState<boolean | null>(null);
  const [view, setView] = useState<Stream>(() => readyStream(startLevel));
  const [box, seen] = useSeen<HTMLDivElement>(0.4);
  const [near, setNear] = useState(true);
  const canvas = useRef<HTMLCanvasElement>(null);
  const stream = useRef(view);

  // It starts by itself once it is on screen, unless the visitor prefers less
  // motion. The pause button always wins, and it rests while out of sight.
  const running = near && (paused === null ? seen === "yes" : !paused);

  useEffect(() => watchView(box.current!, setNear), [box]);

  useEffect(() => {
    const picture = canvas.current!;
    const draw = () => {
      const { showing, at } = stream.current;
      if (showing === null) picture.width = 1; // empties it
      else drawGame(picture, LEVELS[showing].width, at, readColours(picture));
    };
    draw();
    if (!running) return;
    let last = performance.now();
    let told = last;
    let frame = requestAnimationFrame(function tick(now) {
      const dt = Math.min(Math.max(now - last, 0) / 1000, 0.1);
      last = now;
      stream.current = step(stream.current, dt, {
        speed: place.mbps,
        startLevel,
        adapt,
      });
      draw();
      // The numbers beside it only need to change a few times a second.
      if (now - told > 120) {
        told = now;
        setView(stream.current);
      }
      frame = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(frame);
  }, [running, place, startLevel, adapt]);

  const show = (next: Stream) => {
    stream.current = next;
    setView(next);
  };

  const moveTo = (next: (typeof PLACES)[number]) => {
    setPlace(next);
    setPaused(false);
  };

  /** Opens the video again, on another quality. */
  const startOn = (level: number) => {
    setStartLevel(level);
    setPaused(false);
    show(openStream());
  };

  const switchTo = (on: boolean) => {
    setAdapt(on);
    show({ ...stream.current, waited: 0 });
  };

  return (
    <>
      <div ref={box} className={styles.demo}>
        <div className={styles.picture}>
          <canvas
            ref={canvas}
            width={320}
            height={180}
            role="img"
            aria-label="A drawn running game, standing in for a live stream"
          />
          <span className={styles.badge}>
            {LEVELS[view.showing ?? startLevel].name}
          </span>
          {view.stalled && (
            <span className={styles.stall}>
              <i /> Buffering
            </span>
          )}
        </div>

        <div className={styles.result}>
          <dl className={styles.numbers}>
            <div>
              <dt>Video in hand</dt>
              <dd>{inHand(view).toFixed(1)} s</dd>
              <dd
                className={styles.tank}
                style={{ "--full": fullness(view) } as CSSProperties}
                aria-hidden="true"
              />
            </div>
            <div>
              <dt>Time spent waiting</dt>
              <dd>{view.waited.toFixed(1)} s</dd>
            </div>
          </dl>

          <button
            type="button"
            onClick={() => setPaused(running)}
            className={styles.pause}
          >
            {running ? "Pause the demo" : "Play the demo"}
          </button>
        </div>

        <div className={styles.desk}>
          <fieldset className={styles.places}>
            <legend>Where is the viewer?</legend>
            {PLACES.map((option) => (
              <label key={option.name}>
                <input
                  type="radio"
                  name="connection"
                  checked={option === place}
                  onChange={() => moveTo(option)}
                />
                <span>{option.name}</span>
                <span>{option.mbps} Mbps</span>
              </label>
            ))}
          </fieldset>

          <fieldset className={styles.levels}>
            <legend>Start on</legend>
            {LEVELS.map(({ name }, level) => (
              <label key={name}>
                {/* A click rather than a change, so the same one can be tried
                    twice. */}
                <input
                  type="radio"
                  name="startLevel"
                  checked={level === startLevel}
                  onChange={() => {}}
                  onClick={() => startOn(level)}
                />
                <span>{name}</span>
              </label>
            ))}
          </fieldset>

          <label className={styles.switch}>
            <input
              type="checkbox"
              role="switch"
              checked={adapt}
              onChange={(event) => switchTo(event.target.checked)}
            />
            <span>Adapt to the connection</span>
          </label>
        </div>
      </div>

      <div className={styles.rule}>
        <div>{children}</div>
        {config[startLevel]}
      </div>
    </>
  );
}
