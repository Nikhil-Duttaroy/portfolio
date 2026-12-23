"use client";

import { useEffect, useState } from "react";
import styles from "./PalettePicker.module.css";

const PALETTES = ["cobalt", "market", "harbour", "berry", "studio"];
const KEY = "palette";

/** For choosing the site's colours. It only shows while developing. */
export function PalettePicker() {
  const [palette, setPalette] = useState(PALETTES[0]);

  useEffect(() => {
    const saved = localStorage.getItem(KEY);
    if (saved && PALETTES.includes(saved)) setPalette(saved);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.palette = palette;
  }, [palette]);

  const pick = (name: string) => {
    setPalette(name);
    localStorage.setItem(KEY, name);
  };

  return (
    <details className={styles.picker}>
      <summary aria-label="Colours" title="Colours (only shows in development)" />
      <fieldset>
        <legend>Colours</legend>
        {PALETTES.map((name) => (
          <label key={name}>
            <input
              type="radio"
              name="palette"
              checked={name === palette}
              onChange={() => pick(name)}
            />
            {name}
          </label>
        ))}
      </fieldset>
    </details>
  );
}
