import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { Backdrop, Morph } from "@/components/motion/Morph";
import { Schema } from "@/components/Schema";
import { Also } from "@/components/view/Also";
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
import portrait from "../../public/assets/nikhil-duttaroy.png";
import { archivo, onest, sofiaCondensed, sometype } from "./fonts";
import { QualityArt } from "./QualityArt";
import styles from "./entry.module.css";

export const metadata = share(
  "Nikhil Duttaroy | Frontend and React Native engineer, Mumbai",
  `Frontend engineer in Mumbai, the most senior on a team of ${team} at Juspay. React Native, React and TypeScript. At Reliance Jio, cut a 15-second load to 1.`,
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
            Nikhil Duttaroy leads a frontend team at Juspay, and at Jio{" "}
            <Link href="/work#watch">cut a 15-second load to 1</Link>.
          </h1>
          <p>
            I&apos;m a frontend engineer in {place}, with {background.years} of
            experience. I&apos;m the most senior developer on the frontend team of{" "}
            {teamSize} that builds Juspay&apos;s expense app
            {/* Phones leave these out, so the first door shows. Work has it all. */}
            <span className={styles.rest}> in React Native, React and TypeScript</span>.
            <span className={styles.rest}>
              {" "}
              With AI workflows I built, our features ship in 3&nbsp;days instead of
              2&nbsp;weeks, and I pick up backend work too. Before that, I spent three
              years on video at Reliance Jio.
            </span>
          </p>
          <nav className={styles.contact} aria-label="Contact and resume">
            <a href={links.call}>Book a call</a>
            <a href={links.email}>Send an email</a>
            <a href={links.resume}>Resume</a>
            <a href={links.linkedin}>LinkedIn</a>
            <a href={links.github}>GitHub</a>
          </nav>
        </header>

        <main className={styles.doors}>
          <Morph view="work">
            <Link
              href="/work"
              className={`${styles.door} ${styles.work}`}
              style={order(0)}
            >
              <h2>See my work</h2>
              <p>What I built at Juspay and Jio, how I lead, and a design I turned down.</p>
              <p className={styles.result}>
                <b>1.5 months</b> to take Juspay&apos;s expense app from nothing to
                live. About 2,000 people use it now.
              </p>
              <span className={styles.art}>
                <Image
                  src={portrait}
                  alt="Nikhil Duttaroy"
                  sizes="(max-width: 600px) 400px, (max-width: 860px) 546px, (max-width: 1500px) 640px, 820px"
                  priority
                  className={styles.portrait}
                />
              </span>
            </Link>
          </Morph>

          <Morph view="receipts">
            <Link
              href="/receipts"
              className={`${styles.door} ${styles.receipts}`}
              style={order(1)}
            >
              <h2>Check my receipts</h2>
              <p>Pick one of {claims.length} claims and see which part was mine.</p>
              <span className={styles.art} aria-hidden="true">
                <span className={styles.slot} />
                <span className={styles.paper}>
                  <strong>JioStream</strong>
                  <span>
                    <span>Reported by</span>
                    <b>Our sales team</b>
                  </span>
                  <span>
                    <span>Started from</span>
                    <b>A low base</b>
                  </span>
                  <span className={styles.detail}>
                    <span>My part</span>
                    <b>The video player</b>
                  </span>
                  <span className={styles.total}>
                    <span>Conversions</span>
                    <b>+400%</b>
                  </span>
                </span>
              </span>
            </Link>
          </Morph>

          <Morph view="player">
            <Link
              href="/player"
              className={`${styles.door} ${styles.player}`}
              style={order(2)}
            >
              <h2>Break my video player</h2>
              <p>Put the viewer in a lift, and watch what it does about it.</p>
              <QualityArt />
            </Link>
          </Morph>
        </main>

        <footer className={styles.strip}>
          <p>
            <Also />
          </p>
        </footer>
      </div>
    </Backdrop>
  );
}
