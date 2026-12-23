"use client";

import { type FormEvent, type KeyboardEvent, useEffect, useRef, useState } from "react";
import { complete, type Entry } from "./useTerminal";
import styles from "./terminal.module.css";

interface TerminalPanelProps {
  log: Entry[];
  run: (command: string) => void;
  /** Names of the files it can print, for Tab. */
  files: string[];
  /** Fills the space it is given and scrolls inside. */
  tall?: boolean;
}

export function TerminalPanel({ log, run, files, tall }: TerminalPanelProps) {
  const [value, setValue] = useState("");
  const panel = useRef<HTMLDivElement>(null);
  const asked = useRef<string[]>([]);
  const back = useRef(0); // how far up the visitor has gone in what they asked
  const latest = log.at(-1)?.id;

  useEffect(() => {
    if (tall) panel.current?.scrollTo({ top: panel.current.scrollHeight });
  }, [tall, latest]);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (value.trim()) asked.current.push(value);
    back.current = 0;
    run(value);
    setValue("");
  };

  // Up and down bring back earlier commands and Tab finishes one, as in a real
  // terminal. Tab still leaves the field when there is nothing to finish.
  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === "Tab" && !event.shiftKey) {
      const whole = complete(value, files);
      if (!whole || whole === value) return;
      event.preventDefault();
      setValue(whole);
      return;
    }
    const step = { ArrowUp: 1, ArrowDown: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    const all = asked.current;
    back.current = Math.min(Math.max(back.current + step, 0), all.length);
    setValue(all[all.length - back.current] ?? "");
  };

  return (
    <div
      ref={panel}
      className={`${styles.panel} ${tall ? styles.tall : ""}`}
      tabIndex={tall ? 0 : undefined}
      role={tall ? "region" : undefined}
      aria-label={tall ? "Terminal" : undefined}
    >
      <div aria-live="polite">
        {log.map((entry) => (
          <div key={entry.id} className={styles.entry}>
            <p>visitor ~$ {entry.command}</p>
            <Typed text={entry.output} instant={entry.id === 0} />
          </div>
        ))}
      </div>
      <form onSubmit={submit}>
        <label htmlFor="command">visitor ~$</label>
        <input
          id="command"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          onKeyDown={onKeyDown}
          placeholder="type help"
          autoComplete="off"
          autoCapitalize="none"
          spellCheck={false}
        />
      </form>
    </div>
  );
}

/** Types its text out. Screen readers get all of it at once, and the space it
 *  needs is held from the start so nothing below it moves. */
function Typed({ text, instant }: { text: string; instant: boolean }) {
  const [shown, setShown] = useState(instant ? text.length : 0);

  useEffect(() => {
    if (instant) return;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const speed = Math.max(90, text.length / 1.2); // characters a second
    const start = performance.now();
    let frame = requestAnimationFrame(function step(now) {
      const passed = Math.max(now - start, 0) / 1000;
      const count = calm ? text.length : Math.floor(passed * speed);
      setShown(count);
      if (count < text.length) frame = requestAnimationFrame(step);
    });
    return () => cancelAnimationFrame(frame);
  }, [text, instant]);

  return (
    <p>
      <span className={styles.only}>{text}</span>
      <span aria-hidden="true">
        {text.slice(0, shown)}
        <span className={styles.rest}>{text.slice(shown)}</span>
      </span>
    </p>
  );
}

interface HintsProps {
  hints: readonly string[];
  run: (command: string) => void;
}

export function Hints({ hints, run }: HintsProps) {
  return (
    <div className={styles.hints}>
      {hints.map((hint) => (
        <button key={hint} type="button" onClick={() => run(hint)}>
          {hint}
        </button>
      ))}
    </div>
  );
}
