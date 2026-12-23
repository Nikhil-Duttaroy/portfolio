import { type ReactNode, ViewTransition } from "react";

type View = "player" | "receipts" | "profile" | "terminal" | "original";

/** The front page's door and the page behind it share a name, so the browser
 *  grows one into the other. Between two views there is a short fade. Without
 *  support the page just changes. The styles are in globals.css. */
export function Morph({
  view,
  children,
}: {
  view: View;
  children: ReactNode;
}) {
  return (
    <ViewTransition
      name={`view-${view}`}
      share={`morph morph-${view}`}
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
