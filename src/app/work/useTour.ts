"use client";

import { useEffect, useState } from "react";
import { useSeen } from "@/components/motion/Seen";

/** Shows each option once when the demo scrolls into view, so visitors see
 *  what it does. It stops for good as soon as they pick one themselves, or
 *  reach for what is on the screen. */
export function useTour<T extends string>(options: readonly T[]) {
  const [ref, seen] = useSeen<HTMLDivElement>(0.6);
  const [value, setValue] = useState<T>(options[0]);
  const [touched, setTouched] = useState(false);

  useEffect(() => {
    if (seen !== "yes" || touched) return;
    const steps = [...options.slice(1), options[0]].map((option, i) =>
      setTimeout(() => setValue(option), 900 + i * 1400)
    );
    return () => steps.forEach(clearTimeout);
  }, [seen, touched, options]);

  const pick = (option: T) => {
    setTouched(true);
    setValue(option);
  };

  return { ref, value, pick, stop: () => setTouched(true) };
}
