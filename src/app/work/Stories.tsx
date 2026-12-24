import type { CSSProperties } from "react";
import { Code } from "@/components/code/Code";
import shell from "@/components/view/view.module.css";
import { demoSource } from "@/demos/source";
import { CoreDemo } from "./CoreDemo";
import demos from "./demos.module.css";
import { LoadingDemo } from "./LoadingDemo";
import { Merging } from "./Merging";
import work from "./work.module.css";
import { SdkDemo } from "./SdkDemo";
import styles from "./stories.module.css";

const story = `${shell.wrap} ${work.section} ${styles.story}`;

export function LoadingStory() {
  return (
    <section id="loading" className={story}>
      <h2>How 15 seconds became 1</h2>
      <div className={styles.words}>
        <div>
          <h3>What was slow</h3>
          <p>
            JioGames Watch asked one API how many videos there were, which
            layout each used, and for every link and picture, all in one go. The
            page froze until the whole answer arrived. Carousels far down the
            page were loading too, before anyone had scrolled to them.
          </p>
        </div>
        <div>
          <h3>What I tried first</h3>
          <p>
            I added pagination and cached the API. Responses came back faster, but
            it barely changed how long people waited for the screen.
          </p>
        </div>
        <div>
          <h3>What I changed</h3>
          <p>
            I drew the layout first, in chunks. Then I changed the API on the
            backend so it could answer in chunks too, and the page asked only
            for what was on screen. Once that was there, the rest was lazy-loaded
            in the background.
          </p>
        </div>
        <div>
          <h3>What came of it</h3>
          <p>
            The main content showed in 1 second instead of 15. That&apos;s Largest
            Contentful Paint (LCP), measured in Chrome DevTools and Lighthouse. By
            the time people scrolled, the next videos were already there.
          </p>
        </div>
      </div>
      <LoadingDemo />
    </section>
  );
}

export function SdkStory() {
  return (
    <section id="sdk" className={story}>
      <h2>Why every feature is an SDK</h2>
      <div className={styles.words}>
        <div>
          <h3>The idea</h3>
          <p>
            Anything we build at Juspay should be plug and play for anyone. So
            each feature is an SDK of its own, with its own over-the-air
            updates. An app that needs two of them takes two, and brings its own
            shell.
          </p>
        </div>
        <div>
          <h3>How I split it</h3>
          <p>
            Core is plain business logic and nothing else. UI is our components
            and design system. A feature only stitches the two together. It all
            lives in one monorepo, next to the shell for our own app.
          </p>
        </div>
        <div>
          <h3>What it buys us</h3>
          <p>
            If we leave React Native one day, Core stays and only the interface
            is rebuilt. AI is quick at that when the structure gives it a clear
            path.
          </p>
        </div>
      </div>
      <SdkDemo />
      <div className={demos.try} style={{ "--panel": "var(--tint-4)" } as CSSProperties}>
        <div>
          <h3>Change the screen, keep the rules</h3>
          <p>
            A tiny core, running. Move the amount or switch the screen, and the
            answer still comes from this one file.
          </p>
          <Code name="claim.ts" source={demoSource("claim.ts")} />
        </div>
        <CoreDemo />
      </div>
    </section>
  );
}

export function MergingStory() {
  return (
    <section id="merging" className={story}>
      <h2>Test first, then merge</h2>
      <Merging />
    </section>
  );
}
