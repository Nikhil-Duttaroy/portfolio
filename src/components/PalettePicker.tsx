"use client";

import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { PALETTES, savedPalette, savePalette } from "@/content/palettes";
import styles from "./PalettePicker.module.css";

/** Lets visitors choose the site's colours, and remembers their choice. */
export function PalettePicker() {
  const [palette, setPalette] = useState(PALETTES[0]);
  const box = useRef<HTMLDetailsElement>(null);
  const path = usePathname();

  const show = (name: string) => {
    setPalette(name);
    document.documentElement.dataset.palette = name;
  };

  // The page already has the saved colours. This tells the buttons, and puts
  // the colours back after React clears them while developing.
  useLayoutEffect(() => show(savedPalette()), []);

  // A click anywhere else closes it, and so does Escape.
  useEffect(() => {
    const close = (event: PointerEvent | KeyboardEvent) => {
      const away =
        "key" in event
          ? event.key === "Escape"
          : !box.current?.contains(event.target as Node);
      if (away) box.current?.removeAttribute("open");
    };
    addEventListener("pointerdown", close);
    addEventListener("keydown", close);
    return () => {
      removeEventListener("pointerdown", close);
      removeEventListener("keydown", close);
    };
  }, []);

  // The first version of the site keeps its own colours.
  if (path === "/original") return null;

  return (
    <aside className={styles.picker} aria-label="Colours" data-nosnippet="">
      <details ref={box}>
        <summary aria-label="Colours" title="Colours" />
        <fieldset>
          <legend>Colours</legend>
          {PALETTES.map((name) => (
            <label key={name}>
              <input
                type="radio"
                name="palette"
                checked={name === palette}
                onChange={() => {
                  show(name);
                  savePalette(name);
                }}
              />
              {name}
            </label>
          ))}
        </fieldset>
      </details>
    </aside>
  );
}
