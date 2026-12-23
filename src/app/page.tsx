import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { Backdrop, Morph } from "@/components/motion/Morph";
import { Schema } from "@/components/Schema";
import { links, team, teamSize } from "@/content/profile";
import { homeSchema } from "@/content/schema";
import { share } from "@/content/share";
import portrait from "../../public/assets/NikhilCutout.png";
import { archivo, onest, sofiaCondensed, sometype } from "./fonts";
import styles from "./entry.module.css";

export const metadata = share(
  "Nikhil Duttaroy | Frontend and React Native engineer, India",
  `Frontend engineer in India, leading a team of ${team} at Juspay in React Native and React. Before that, three years of video and live streaming at Reliance Jio.`,
  "/"
);

const order = (n: number) => ({ "--n": n }) as CSSProperties;

const RESULTS = [
  { value: "1.5 months", text: "to take Juspay's expense app from nothing to live" },
  { value: "15 s to 1 s", text: "to show the first videos on JioGames Watch, for 500K+ monthly users" },
  { value: "2 weeks to 3 days", text: "to ship a feature, with workflows I built to help devs use AI effectively" },
];

export default function Entry() {
  return (
    <Backdrop>
      <Schema data={homeSchema} />
      <div
        className={`${styles.page} ${onest.variable} ${archivo.variable} ${sofiaCondensed.variable} ${sometype.variable}`}
      >
        <header className={styles.intro}>
          <h1>
            Nikhil Duttaroy builds frontends, leads a team, and picks up backend
            work too.
          </h1>
          <div className={styles.side}>
            <p>
              I lead a frontend team of {teamSize} at Juspay. Before that, I spent
              three years on video at Reliance Jio.
            </p>
            <p className={styles.contact}>
              <a href={links.call}>Book a call</a>
              <a href={links.email}>Send an email</a>
            </p>
          </div>
          <p className={styles.joke}>
            <b>
              Without AI you&apos;d get one portfolio, sometime next year. Pick
              from three.
            </b>{" "}
            I directed Claude. The idea, the facts and the final say are mine.
          </p>
        </header>

        <main className={styles.doors} aria-label="Ways to see my work">
          <Morph view="profile">
            <Link
              href="/profile"
              className={`${styles.door} ${styles.profile}`}
              style={order(0)}
            >
              <h2>Get the full story</h2>
              <p>What I built, how I built it, and which part was mine.</p>
              <span className={styles.results}>
                {RESULTS.map(({ value, text }) => (
                  <span key={value}>
                    <b>{value}</b> {text}
                  </span>
                ))}
              </span>
              <span className={styles.art}>
                <Image
                  src={portrait}
                  alt=""
                  sizes="(max-width: 600px) 60vw, 480px"
                  priority
                  className={styles.portrait}
                />
              </span>
            </Link>
          </Morph>

          <Morph view="player">
            <Link
              href="/player"
              className={`${styles.door} ${styles.player}`}
              style={order(1)}
            >
              <h2>Play it like a video</h2>
              <p>My three biggest projects, and a player to break.</p>
              <span className={styles.art} aria-hidden="true">
                <span className={styles.screen}>
                  <svg viewBox="0 0 60 60" width="64" height="64">
                    <path d="M18 10v40l34-20z" fill="currentColor" />
                  </svg>
                </span>
                <span className={styles.track}>
                  <span />
                </span>
              </span>
            </Link>
          </Morph>

          <Morph view="receipts">
            <Link
              href="/receipts"
              className={`${styles.door} ${styles.receipts}`}
              style={order(2)}
            >
              <h2>Check the receipts</h2>
              <p>Pick a claim and see what&apos;s behind it.</p>
              <span className={styles.art} aria-hidden="true">
                <span className={styles.slot} />
                <span className={styles.paper}>
                  <span>
                    <span>Before</span>
                    <b>10 days</b>
                  </span>
                  <span>
                    <span>After</span>
                    <b>3 days</b>
                  </span>
                  <span className={styles.total}>
                    <span>Saved</span>
                    <b>7 days</b>
                  </span>
                </span>
              </span>
            </Link>
          </Morph>
        </main>

        <nav className={styles.more} aria-label="More">
          <a href={links.resume} className={styles.resume}>
            Skip to the resume <span>PDF</span>
          </a>
          <Morph view="terminal">
            <Link href="/terminal" className={styles.terminal}>
              Ask the terminal
              <span className={styles.prompt} aria-hidden="true">
                ~$ <span>what did you build?</span>
              </span>
            </Link>
          </Morph>
          <Morph view="original">
            <Link href="/original" className={styles.original}>
              See the original site
              <span className={styles.bento} aria-hidden="true">
                {[0, 1, 2, 3, 4, 5, 6].map((i) => (
                  <i key={i} style={{ "--i": i } as CSSProperties} />
                ))}
              </span>
            </Link>
          </Morph>
        </nav>
      </div>
    </Backdrop>
  );
}
