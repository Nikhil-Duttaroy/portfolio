"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/** Marks the document once any page other than the front one has been seen.
 *  The front page's entrance is for a first arrival; on the way back the page
 *  transition does that work. */
export function Visited() {
  const path = usePathname();
  useEffect(() => {
    if (path !== "/") document.documentElement.dataset.visited = "";
  }, [path]);
  return null;
}
