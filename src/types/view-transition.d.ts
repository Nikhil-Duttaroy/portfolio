import type { ReactNode } from "react";

// Next's App Router runs a React that has <ViewTransition>; the installed type
// package does not know it yet.
declare module "react" {
  export function ViewTransition(props: {
    name?: string;
    share?: string | Record<string, string>;
    enter?: string;
    exit?: string;
    default?: string;
    children?: ReactNode;
  }): ReactNode;
}
