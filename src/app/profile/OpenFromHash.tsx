"use client";

import { useEffect } from "react";

/** Opens the work row a link points at, such as /profile#stream. */
export function OpenFromHash() {
  useEffect(() => {
    const open = () => {
      const row = document.getElementById(window.location.hash.slice(1));
      if (row instanceof HTMLDetailsElement) row.open = true;
    };
    open();
    window.addEventListener("hashchange", open);
    return () => window.removeEventListener("hashchange", open);
  }, []);

  return null;
}
