type Colours = Record<"sky" | "hill" | "ink" | "sun" | "hero" | "paper", string>;

export const readColours = (element: Element): Colours => {
  const style = getComputedStyle(element);
  const read = (name: string) => style.getPropertyValue(name).trim();
  return {
    sky: read("--ch-watch"),
    hill: read("--ch-stream"),
    ink: read("--pl-ink"),
    sun: read("--pl-pop"),
    hero: read("--ch-expense"),
    paper: read("--pl-paper"),
  };
};

/** One frame of a little endless runner, `at` seconds in. It is drawn on a
 *  320 by 180 stage, so the canvas's own size decides how sharp it looks. */
export function drawGame(
  canvas: HTMLCanvasElement,
  width: number,
  at: number,
  c: Colours
) {
  const height = Math.round((width * 9) / 16);
  if (canvas.width !== width) {
    canvas.width = width;
    canvas.height = height;
  }
  const g = canvas.getContext("2d")!;
  g.setTransform(width / 320, 0, 0, width / 320, 0, 0);
  const shape = (colour: string, draw: () => void) => {
    g.fillStyle = colour;
    g.beginPath();
    draw();
    g.fill();
  };

  g.fillStyle = c.sky;
  g.fillRect(0, 0, 320, 180);
  shape(c.sun, () => g.arc(258, 48, 18, 0, 7));

  // Two rows of hills, the near one moving faster.
  for (const [colour, base, tall, gap, speed] of [
    [c.paper, 122, 52, 118, 9],
    [c.hill, 146, 44, 86, 26],
  ] as const) {
    const shift = (at * speed) % gap;
    for (let x = -shift - gap; x < 320 + gap; x += gap) {
      shape(colour, () => {
        g.moveTo(x, base);
        g.quadraticCurveTo(x + gap / 2, base - tall * 2, x + gap, base);
      });
    }
    g.fillRect(0, base - 0.5, 320, 40);
  }
  g.fillStyle = c.ink;
  g.fillRect(0, 150, 320, 40);

  // A post comes by every 1.6 seconds and the runner clears it.
  const beat = 1.6;
  const pace = 95;
  const phase = at % beat;
  for (let k = -1; k < 3; k++) {
    const x = 92 + (k * beat - phase + beat / 2) * pace;
    shape(c.ink, () => g.roundRect(x - 4, 132, 8, 22, 2));
    shape(c.paper, () => g.rect(x - 4, 138, 8, 3));
  }
  const near = 1 - Math.min(Math.abs(phase - beat / 2) / 0.42, 1);
  const y = 141 - Math.sin((near * Math.PI) / 2) * 42;
  shape(c.ink, () => g.arc(92, y, 9.5, 0, 7));
  shape(c.hero, () => g.arc(92, y, 7.5, 0, 7));
  shape(c.ink, () => {
    g.arc(94.5, y - 2, 1.2, 0, 7);
    g.arc(98, y - 2, 1.2, 0, 7);
  });

  // Fine print, to show what each quality can and can't carry.
  g.fillStyle = c.ink;
  g.font = "700 9px system-ui, sans-serif";
  g.textAlign = "right";
  g.fillText(`SCORE ${String(Math.floor(at / beat) * 10).padStart(5, "0")}`, 308, 18);
  // On a phone the picture is about as wide as this stage, so 5 would be too small.
  g.font = `600 ${canvas.clientWidth < 600 ? 8 : 5}px system-ui, sans-serif`;
  g.fillStyle = c.paper;
  g.fillText("If you can read this, it's 1080p or better.", 308, 171);
}
