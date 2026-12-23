"use client";

import {
  type FormEvent,
  type KeyboardEvent,
  type MouseEvent,
  useEffect,
  useRef,
  useState,
} from "react";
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
  const field = useRef<HTMLInputElement>(null);
  const asked = useRef<string[]>([]);
  const back = useRef(0); // how far up the visitor has gone in what they asked
  const latest = log.at(-1)?.id;

  // Keeps the newest answer and the prompt under it in sight.
  useEffect(() => {
    const box = panel.current!;
    if (tall) {
      box.scrollTo({ top: box.scrollHeight });
    } else if (latest) {
      const form = field.current!.form!;
      const answer = form.previousElementSibling!.lastElementChild ?? form;
      const height =
        form.getBoundingClientRect().bottom - answer.getBoundingClientRect().top;
      if (height > innerHeight * 0.8) answer.scrollIntoView({ block: "start" });
      else form.scrollIntoView({ block: "nearest" });
    }
  }, [tall, latest]);

  // When the terminal is the whole page, typing works from anywhere on it.
  useEffect(() => {
    if (!tall) return;
    const type = (event: globalThis.KeyboardEvent) => {
      const { key, ctrlKey, metaKey, altKey } = event;
      if (key.length > 1 || key === " " || ctrlKey || metaKey || altKey) return;
      field.current?.focus();
    };
    window.addEventListener("keydown", type);
    return () => window.removeEventListener("keydown", type);
  }, [tall]);

  // A click anywhere in the window goes to the prompt, unless it was for
  // copying some text or following a link.
  const toPrompt = (event: MouseEvent<HTMLDivElement>) => {
    if ((event.target as Element).closest("a")) return;
    if (getSelection()?.isCollapsed) field.current?.focus({ preventScroll: true });
  };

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
      onClick={toPrompt}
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
          ref={field}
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

// Addresses in an answer, with or without https in front.
const ADDRESS =
  /(https?:\/\/\S+|(?:calendly|linkedin|github)\.com\/\S+|[\w.]+@[\w-]+\.\w+)/;

const withLinks = (text: string) =>
  text.split(ADDRESS).map((part, i) => {
    if (i % 2 === 0) return part;
    const href = part.includes("@")
      ? `mailto:${part}`
      : part.replace(/^(?!https?:)/, "https://");
    return (
      <a key={i} href={href}>
        {part}
      </a>
    );
  });

/** Types its text out. Screen readers get all of it at once, and the space it
 *  needs is held from the start so nothing below it moves. The full text takes
 *  over once the typing is done, which is when its links can be used. */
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

  const done = shown >= text.length;
  return (
    <p>
      <span className={done ? undefined : styles.only}>{withLinks(text)}</span>
      {!done && (
        <span aria-hidden="true">
          {text.slice(0, shown)}
          <span className={styles.rest}>{text.slice(shown)}</span>
        </span>
      )}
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
