"use client";

import { useClip } from "@/components/motion/useClip";
import type { ProjectId } from "@/content/profile";
import { SCENES } from "./ChapterArt";
import styles from "./chapters.module.css";

/** One player chapter on its own. */
export function LiveChapter({ id }: { id: ProjectId }) {
  const { Art, length, still, from } = SCENES.find((s) => s.id === id)!;
  const { box, at, running, ended, toggle } = useClip<HTMLDivElement>({
    length,
    still,
    from,
  });

  return (
    <div ref={box} className={styles.live}>
      <Art at={at} />
      <button type="button" onClick={toggle} className={styles.toggle}>
        {running ? "Pause" : ended ? "Play again" : "Play"}
        <span className={styles.only}> the drawing</span>
      </button>
    </div>
  );
}
