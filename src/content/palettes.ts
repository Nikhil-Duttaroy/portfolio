/** The palettes in palettes.css. The first one is the default. */
export const PALETTES = ["cobalt", "market", "harbour", "berry", "studio"];

const KEY = "palette";

/** Goes in the page's head, so a saved palette is there before the first
 *  paint. Browsers can block storage, and even reading it then throws. */
export const restorePalette = `try{document.documentElement.dataset.palette=localStorage.getItem("${KEY}")||""}catch{}`;

export function savedPalette() {
  try {
    const saved = localStorage.getItem(KEY);
    if (saved && PALETTES.includes(saved)) return saved;
  } catch {}
  return PALETTES[0];
}

/** Where storage is blocked, the choice lasts until the page is closed. */
export function savePalette(name: string) {
  try {
    localStorage.setItem(KEY, name);
  } catch {}
}
