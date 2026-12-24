import Link from "next/link";
import { Code } from "@/components/code/Code";
import { ViewShell } from "@/components/view/ViewShell";
import shell from "@/components/view/view.module.css";
import { share } from "@/content/share";
import { demoSource } from "@/demos/source";
import { archivo, sometype } from "../fonts";
import { LEVELS } from "./adaptive";
import { AdaptiveDemo } from "./AdaptiveDemo";
import { OldWait } from "./OldWait";
import styles from "./player.module.css";

export const metadata = share(
  "Adaptive video player demo with hls.js config",
  "Try to break a small adaptive bitrate player, and change the hls.js config behind it. Then sit through the 15-second load I cut to 1.",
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
      <section>
        <div className={styles.band}>
          <div className={`${shell.wrap} ${styles.lead}`}>
            <h1>Try to break my video player</h1>
            <p>
              At Jio I built JioStream&apos;s player. It uses adaptive bitrate,
              so the quality follows the viewer&apos;s connection. This is a small
              version <Link href="/receipts#site">made for this site</Link>, so it
              isn&apos;t Jio&apos;s code. Put the viewer in a lift and watch the
              picture soften instead of stop. Then start on 4K, or turn adapting
              off, and see how long they wait.
            </p>
          </div>
        </div>
        <div className={`${shell.wrap} ${styles.demo}`}>
          <noscript>
            <p>The player needs JavaScript. The settings behind it are below.</p>
          </noscript>
          <AdaptiveDemo config={configs}>
            <h2>The settings behind it</h2>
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
        </div>
      </section>

      <OldWait />
    </ViewShell>
  );
}
