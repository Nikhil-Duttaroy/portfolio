"use client";

import { type CSSProperties, useEffect, useRef, useState } from "react";
import { useSeen } from "@/components/motion/Seen";
import { FULL, inHand, startStream, step, type Stream } from "./adaptive";
import { drawGame, readColours } from "./drawGame";
import styles from "./adaptive.module.css";

const PLACES = [
  { name: "In a lift", mbps: 0.5 },
  { name: "On a train", mbps: 3 },
  { name: "On office Wi-Fi", mbps: 40 },
];

/** A small adaptive player. The connection and the download are pretend, the
 *  decisions are real: it runs the same rule that is printed under it. */
export function AdaptiveDemo() {
  const [place, setPlace] = useState(PLACES[2]);
  const [adapt, setAdapt] = useState(true);
  const [paused, setPaused] = useState<boolean | null>(null);
  const [view, setView] = useState<Stream>(startStream);
  const [box, seen] = useSeen<HTMLDivElement>(0.4);
  const [near, setNear] = useState(true);
  const canvas = useRef<HTMLCanvasElement>(null);
  const stream = useRef(view);

  // It starts by itself once it is on screen, unless the visitor prefers less
  // motion. The pause button always wins, and it rests while out of sight.
  const running = near && (paused === null ? seen === "yes" : !paused);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) =>
      setNear(entry.isIntersecting)
    );
    observer.observe(box.current!);
    return () => observer.disconnect();
  }, [box]);

  useEffect(() => {
    const picture = canvas.current!;
    const draw = () =>
      drawGame(
        picture,
        stream.current.showing.width,
        stream.current.at,
        readColours(picture)
      );
    draw();
    if (!running) return;
    let last = performance.now();
    let told = last;
    let frame = requestAnimationFrame(function tick(now) {
      const dt = Math.min(Math.max(now - last, 0) / 1000, 0.1);
      last = now;
      stream.current = step(stream.current, dt, place.mbps, adapt);
      draw();
      // The numbers beside it only need to change a few times a second.
      if (now - told > 120) {
        told = now;
        setView(stream.current);
      }
      frame = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(frame);
  }, [running, place, adapt]);

  const switchTo = (on: boolean) => {
    setAdapt(on);
    stream.current = { ...stream.current, waited: 0 };
    setView(stream.current);
  };

  return (
    <div ref={box} className={styles.demo}>
      <div className={styles.picture}>
        <canvas
          ref={canvas}
          width={320}
          height={180}
          role="img"
          aria-label="A drawn running game, standing in for a live stream"
        />
        <span className={styles.badge}>{view.showing.name}</span>
        {view.stalled && (
          <span className={styles.stall}>
            <i /> Buffering
          </span>
        )}
      </div>

      <div className={styles.desk}>
        <fieldset>
          <legend>Where is the viewer?</legend>
          {PLACES.map((option) => (
            <label key={option.name}>
              <input
                type="radio"
                name="connection"
                checked={option === place}
                onChange={() => setPlace(option)}
              />
              <span>{option.name}</span>
              <span>{option.mbps} Mbps</span>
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

        <dl className={styles.numbers}>
          <div>
            <dt>Video in hand</dt>
            <dd>{inHand(view).toFixed(1)} s</dd>
            <dd
              className={styles.tank}
              style={{ "--full": inHand(view) / FULL } as CSSProperties}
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
    </div>
  );
}
