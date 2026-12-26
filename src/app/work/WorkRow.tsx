"use client";

import { type MouseEvent, type ReactNode, useRef, useState } from "react";
import styles from "./work.module.css";

// Which rows a visitor left open. The back button then finds the page as long as it
// was, and returns to the right place.
const left = new Map<string, boolean>();

interface WorkRowProps {
  id: string;
  open: boolean;
  summary: ReactNode;
  children: ReactNode;
}

/** A disclosure row that opens and closes smoothly. The browser still owns the
 *  open state, so it works without JavaScript and with find-in-page. */
export function WorkRow({ id, open, summary, children }: WorkRowProps) {
  const [first] = useState(() => left.get(id) ?? open);
  const row = useRef<HTMLDetailsElement>(null);
  const fold = useRef<HTMLDivElement>(null);
  const motion = useRef<Animation | null>(null);

  const toggle = (event: MouseEvent) => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    event.preventDefault();
    const details = row.current!;
    const content = fold.current!;
    const opening = !details.open || "closing" in details.dataset;
    // Turning around half way starts from wherever the row is now.
    const from = details.open ? content.offsetHeight : 0;

    motion.current?.cancel();
    details.open = true;
    if (opening) delete details.dataset.closing;
    else details.dataset.closing = "";

    motion.current = content.animate(
      { height: [`${from}px`, `${opening ? content.scrollHeight : 0}px`] },
      { duration: 620, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
    );
    motion.current.onfinish = () => {
      if (!opening) details.open = false;
      delete details.dataset.closing;
    };
  };

  return (
    <details
      ref={row}
      id={id}
      open={first}
      onToggle={(event) => left.set(id, event.currentTarget.open)}
    >
      <summary onClick={toggle}>
        {summary}
        <svg viewBox="0 0 20 20" aria-hidden="true">
          <path d="M4 7l6 6 6-6" />
        </svg>
      </summary>
      <div ref={fold} className={styles.fold}>
        <div className={styles.detail}>{children}</div>
      </div>
    </details>
  );
}
