import Link from "next/link";
import { Code } from "@/components/code/Code";
import { ViewShell } from "@/components/view/ViewShell";
import shell from "@/components/view/view.module.css";
import { share } from "@/content/share";
import { demoSource } from "@/demos/source";
import { archivo, sometype } from "../fonts";
import { AdaptiveDemo } from "./AdaptiveDemo";
import { CareerPlayer } from "./CareerPlayer";
import styles from "./player.module.css";

export const metadata = share(
  "Career player and adaptive video demo",
  "Play my three biggest projects like a video, then try to break an adaptive bitrate player and read the TypeScript that picks the quality.",
  "/player"
);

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
            instead of stop. Then turn adapting off.
          </p>
        </div>
        <AdaptiveDemo />
        <div className={styles.rule}>
          <div>
            <h3>The rule behind it</h3>
            <p>
              Pick the best picture the connection can carry with some room to
              spare, and be more careful when little video is left. This is the
              file the demo above is running.
            </p>
            <p>
              The connection speeds and the download are simulated.
            </p>
          </div>
          <Code name="pickQuality.ts" source={demoSource("pickQuality.ts")} />
        </div>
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
