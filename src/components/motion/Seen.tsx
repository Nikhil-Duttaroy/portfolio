"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";

/** Whether an element has scrolled into view yet. It stays "unset" without
 *  JavaScript or with reduced motion, and styles must treat that as the
 *  finished state, so nothing ever depends on the animation running. */
export function useSeen<T extends Element>(amount = 0.4) {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState<"unset" | "no" | "yes">("unset");

  useEffect(() => {
    const element = ref.current;
    if (!element || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        setSeen(entry.isIntersecting ? "yes" : "no");
        if (entry.isIntersecting) observer.disconnect();
      },
      { threshold: amount }
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [amount]);

  return [ref, seen] as const;
}

/** A div whose styles can start an animation once it is in view. */
export function Seen({
  className,
  hidden,
  children,
}: {
  className?: string;
  /** For pure decoration: keeps it away from screen readers. */
  hidden?: boolean;
  children?: ReactNode;
}) {
  const [ref, seen] = useSeen<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className={className}
      data-seen={seen}
      aria-hidden={hidden || undefined}
    >
      {children}
    </div>
  );
}
