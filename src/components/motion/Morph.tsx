import { type ReactNode, ViewTransition } from "react";

type View = "work" | "player" | "receipts" | "original";

/** The front page's door and the page behind it share a name, so the browser
 *  grows one into the other. Between two views there is a short fade. Without
 *  support the page just changes. The styles are in globals.css.
 *
 *  A link of the type "home" goes to the top of the front page. On a phone only
 *  the first door shows there, so the others get a name of their own for it. */
export function Morph({
  view,
  children,
}: {
  view: View;
  children: ReactNode;
}) {
  const morph = `morph morph-${view}`;
  return (
    <ViewTransition
      name={`view-${view}`}
      share={{
        home: view === "work" ? morph : `${morph} homeward`,
        default: morph,
      }}
      enter="swap"
      exit="swap"
      default="none"
    >
      {children}
    </ViewTransition>
  );
}

/** The front page itself, which stays put behind a door that is moving. */
export function Backdrop({ children }: { children: ReactNode }) {
  return (
    <ViewTransition enter="backdrop" exit="backdrop" default="none">
      {children}
    </ViewTransition>
  );
}
