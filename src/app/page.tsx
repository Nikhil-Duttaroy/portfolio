import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { Backdrop, Morph } from "@/components/motion/Morph";
import { Schema } from "@/components/Schema";
import {
  background,
  claims,
  links,
  place,
  team,
  teamSize,
} from "@/content/profile";
import { homeSchema } from "@/content/schema";
import { share } from "@/content/share";
import portrait from "../../public/assets/NikhilCutout.png";
import { archivo, onest, sofiaCondensed, sometype } from "./fonts";
import { PlayerDoor } from "./PlayerDoor";
import styles from "./entry.module.css";

export const metadata = share(
  "Nikhil Duttaroy | Frontend and React Native engineer, Mumbai",
  `Frontend engineer in Mumbai, leading a team of ${team} at Juspay in React Native and React. At Reliance Jio, cut a 15-second load to 1.`,
  "/"
);

const order = (n: number) => ({ "--n": n }) as CSSProperties;

export default function Entry() {
  return (
    <Backdrop>
      <Schema data={homeSchema} />
      <div
        className={`${styles.page} ${onest.variable} ${archivo.variable} ${sofiaCondensed.variable} ${sometype.variable}`}
      >
        <header className={styles.intro}>
          <h1>
            Nikhil Duttaroy leads a frontend team at Juspay, and at Jio cut a
            15-second load to 1.
          </h1>
          <p>
            I&apos;m a frontend engineer in {place}, with {background.years} of
            experience. My team of {teamSize} builds Juspay&apos;s expense app in
            React Native, React and TypeScript, and I pick up backend work too.
            Before that, I spent three years on video at Reliance Jio.
          </p>
          <nav className={styles.contact} aria-label="Contact and resume">
            <a href={links.call}>Book a call</a>
            <a href={links.email}>Send an email</a>
            <a href={links.resume}>Resume</a>
            <a href={links.linkedin}>LinkedIn</a>
            <a href={links.github}>GitHub</a>
          </nav>
        </header>

        <main className={styles.doors} aria-label="Ways to see my work">
          <Morph view="player">
            <PlayerDoor
              className={`${styles.door} ${styles.player}`}
              style={order(0)}
            >
              <h2>Play it like a video</h2>
              <p>My three biggest projects in 37 seconds, then a player to break.</p>
            </PlayerDoor>
          </Morph>

          <Morph view="profile">
            <Link
              href="/profile"
              className={`${styles.door} ${styles.profile}`}
              style={order(1)}
            >
              <h2>Get the full story</h2>
              <p>What I built, how I lead, and which part was mine.</p>
              <p className={styles.result}>
                <b>1.5 months</b> to take Juspay&apos;s expense app from nothing to
                live
              </p>
              <span className={styles.art}>
                <Image
                  src={portrait}
                  alt=""
                  sizes="(max-width: 600px) 50vw, 480px"
                  priority
                  className={styles.portrait}
                />
              </span>
            </Link>
          </Morph>

          <Morph view="receipts">
            <Link
              href="/receipts#load"
              className={`${styles.door} ${styles.receipts}`}
              style={order(2)}
            >
              <h2>Check the receipts</h2>
              <p>Pick one of {claims.length} claims and see what&apos;s behind it.</p>
              <span className={styles.art} aria-hidden="true">
                <span className={styles.slot} />
                <span className={styles.paper}>
                  <strong>JioGames Watch</strong>
                  <span>
                    <span>Before</span>
                    <b>15 seconds</b>
                  </span>
                  <span className={styles.detail}>
                    <span>Checked in</span>
                    <b>Lighthouse</b>
                  </span>
                  <span className={styles.detail}>
                    <span>My part</span>
                    <b>Page and API</b>
                  </span>
                  <span className={styles.total}>
                    <span>After</span>
                    <b>1 second</b>
                  </span>
                </span>
              </span>
            </Link>
          </Morph>
        </main>

        <footer className={styles.strip}>
          <p>
            AI workflows I built took my team&apos;s features from 2 weeks to 3
            days. I directed Claude to build this site too.{" "}
            <Link href="/receipts#site">See what I rejected</Link>
          </p>
          <nav aria-label="More">
            <Morph view="terminal">
              <Link href="/terminal">Terminal</Link>
            </Morph>
            <Morph view="original">
              <Link href="/original">Original site</Link>
            </Morph>
          </nav>
        </footer>
      </div>
    </Backdrop>
  );
}
