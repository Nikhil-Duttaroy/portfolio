# Nikhil Duttaroy's portfolio

The code behind [nikhilduttaroy.netlify.app](https://nikhilduttaroy.netlify.app). It's a small Next.js site about my frontend work at Juspay and Reliance Jio, with a video player you can try to break.

| Page | What it's for |
| --- | --- |
| `/` | Who I am, and a door to each of the pages below |
| `/work` | What I built, how I lead, a design I turned down, and a terminal that answers questions |
| `/player` | A small adaptive player you can try to break, and the 15-second load I cut to 1 |
| `/receipts` | One receipt for each result, with my part in it |
| `/original` | The first version of this site, kept as it was |

## Files to read first

- [`src/app/player/adaptive.ts`](src/app/player/adaptive.ts) and [`pickLevel.ts`](src/app/player/pickLevel.ts): the adaptive player, by the same rules as hls.js. Picking the quality is a function of its own, with its own tests.
- [`src/demos/source.ts`](src/demos/source.ts): reads a demo's own source while the site builds. The code a page shows is always the code it runs.
- [`src/app/work/WorkRow.tsx`](src/app/work/WorkRow.tsx): a row that opens smoothly but leaves the open state to the browser, so it works without JavaScript and with find-in-page.
- [`src/app/palettes.css`](src/app/palettes.css): five colour themes, about twenty values each. Every other shade is mixed from those.

## Running it

You need Node 24 and pnpm 9.

```bash
pnpm install
pnpm dev
```

`pnpm lint`, `pnpm test` and `pnpm build` are the checks that every pull request has to pass. The build checks the types too.

## Where things are

- `src/content`: the facts that several pages share, each written once
- `src/app`: a folder per page, with its own styles and demos
- `src/components`: what the pages have in common, such as the menu, the terminal and the page transitions
- `src/demos`: small pieces of real code that the pages both show and run
- `src/Utils` and the `*.component.tsx` files: the original site

Animations are CSS, the Web Animations API and `requestAnimationFrame`. Only the original site uses a library for them, Motion. They stop for anyone who has asked their device for less motion.

## Licence

See [LICENSE](LICENSE).
