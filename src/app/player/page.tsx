import Link from "next/link";
import { Code } from "@/components/code/Code";
import { ViewShell } from "@/components/view/ViewShell";
import shell from "@/components/view/view.module.css";
import { share } from "@/content/share";
import { demoSource } from "@/demos/source";
import { archivo, sometype } from "../fonts";
import { LEVELS } from "./adaptive";
import { AdaptiveDemo } from "./AdaptiveDemo";
import { CareerPlayer } from "./CareerPlayer";
import styles from "./player.module.css";

export const metadata = share(
  "Career player and adaptive video demo",
  "Play my three biggest projects like a video, then try to break an adaptive bitrate player and change the hls.js config behind it.",
  "/player"
);

const configs = LEVELS.map((_, level) => {
  const line = `startLevel: ${level},`;
  return (
    <Code
      key={level}
      name="hlsConfig.ts"
      source={demoSource("hlsConfig.ts").replace(/startLevel: \d,/, line)}
      mark={line}
    />
  );
});

export default function PlayerView() {
  return (
    <ViewShell
      view="/player"
      className={`${archivo.className} ${sometype.variable} ${styles.view}`}
      ask="Want to talk about a role or a project?"
    >
      <CareerPlayer />

      <section id="adapt" className={`${shell.wrap} ${styles.adapt}`}>
        <div className={styles.lead}>
          <h2>Now try to break one</h2>
          <p>
            The JioStream player follows the viewer&apos;s connection. I directed
            Claude to build this small version for the page, so it isn&apos;t
            Jio&apos;s code. Put the viewer in a lift and watch the picture soften
            instead of stop. Then start on 4K, or turn adapting off, and see how
            long they wait.
          </p>
        </div>
        <AdaptiveDemo config={configs}>
          <h3>The settings behind it</h3>
          <p>
            I built JioStream&apos;s player on hls.js. It picks the quality by
            itself, and I set how through its config, such as{" "}
            <code>startLevel</code>, the quality a video opens on. Start low and
            it plays at once, but soft. Start high and a slow connection waits.
          </p>
          <p>
            This demo runs on the config you see here, by the same rules as
            hls.js. The values are examples, and the connection is simulated.
          </p>
        </AdaptiveDemo>
      </section>

      <section className={`${shell.wrap} ${styles.next}`}>
        <h2>There&apos;s more behind each chapter</h2>
        <ul>
          <li>
            <Link href="/profile#loading">How 15 seconds became 1</Link>
          </li>
          <li>
            <Link href="/profile#sdk">Why every feature is an SDK</Link>
          </li>
          <li>
            <Link href="/receipts">The numbers, one receipt each</Link>
          </li>
        </ul>
      </section>
    </ViewShell>
  );
}
