"use client";

import { MotionConfig } from "motion/react";
import type { ReactNode } from "react";

/** Makes the original site's cards respect a visitor's reduced motion setting. */
export function CalmMotion({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
