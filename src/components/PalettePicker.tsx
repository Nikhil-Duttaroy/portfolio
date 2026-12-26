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
  // eslint-disable-next-line react-hooks/set-state-in-effect -- only the browser knows them
  useLayoutEffect(() => show(savedPalette()), []);

  // A click anywhere else closes it. So does Escape, and if focus was inside
  // it goes back to the tab.
  useEffect(() => {
    const onPointer = ({ target }: PointerEvent) => {
      if (box.current?.contains(target as Node)) return;
      box.current?.removeAttribute("open");
    };
    const onKey = ({ key }: KeyboardEvent) => {
      if (key !== "Escape" || !box.current?.open) return;
      const inside = box.current.contains(document.activeElement);
      box.current.open = false;
      if (inside) box.current.querySelector("summary")!.focus();
    };
    addEventListener("pointerdown", onPointer);
    addEventListener("keydown", onKey);
    return () => {
      removeEventListener("pointerdown", onPointer);
      removeEventListener("keydown", onKey);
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
