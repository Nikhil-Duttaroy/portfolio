"use client";

import { type ReactNode, useLayoutEffect, useState } from "react";
import shell from "@/components/view/view.module.css";
import styles from "./stories.module.css";
import work from "./work.module.css";

// The ones a visitor has opened. The back button then finds the page as long as
// it was, and returns to the right place.
const opened = new Set<string>();

interface StoryProps {
  id: string;
  title: string;
  children: ReactNode;
}

/** One of the stories for engineers. On phones each is a row that opens, because
 *  together they are half of the page. On wider screens the row is a plain
 *  heading and the story is always there. */
export function Story({ id, title, children }: StoryProps) {
  const [open, setOpen] = useState(() => opened.has(id));

  const toggle = () => {
    if (open) opened.delete(id);
    else opened.add(id);
    setOpen(!open);
  };

  // Links to a story open it, from another page or from this one. Next's links
  // don't tell the page that the hash changed, so this listens to the click.
  useLayoutEffect(() => {
    const show = () => {
      opened.add(id);
      setOpen(true);
    };
    const arrive = () => {
      if (window.location.hash === `#${id}`) show();
    };
    const follow = ({ target }: MouseEvent) => {
      if ((target as Element).closest(`a[href$="#${id}"]`)) show();
    };
    arrive();
    window.addEventListener("hashchange", arrive);
    window.addEventListener("click", follow);
    return () => {
      window.removeEventListener("hashchange", arrive);
      window.removeEventListener("click", follow);
    };
  }, [id]);

  return (
    <section
      id={id}
      className={`${shell.wrap} ${work.section} ${styles.story}`}
      data-open={open || undefined}
    >
      <button
        type="button"
        className={styles.toggle}
        aria-expanded={open}
        aria-label={title}
        onClick={toggle}
      >
        <svg viewBox="0 0 20 20" aria-hidden="true">
          <path d="M4 7l6 6 6-6" />
        </svg>
      </button>
      <h2>{title}</h2>
      {children}
    </section>
  );
}
