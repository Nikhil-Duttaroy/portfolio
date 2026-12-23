import Image from "next/image";
import Link from "next/link";
import { links, teamSize } from "@/content/profile";
import portrait from "../../public/assets/Nikhil.jpeg";
import { archivo, onest, sofiaCondensed, sometype } from "./fonts";
import styles from "./entry.module.css";

export default function Entry() {
  return (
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
            I&apos;m at Juspay with a frontend team of {teamSize}. We took an
            expense app from nothing to live in 1.5 months.
          </p>
          <p className={styles.contact}>
            <a href={links.call}>Book a call</a>
            <a href={links.email}>Send an email</a>
          </p>
        </div>
        <div className={styles.joke}>
          <p>
            Without AI you&apos;d get one portfolio, sometime next year. Pick
            from three.
          </p>
          <p>
            I directed the same AI, Claude, through three design skills. Same
            facts, three different results.
          </p>
        </div>
      </header>

      <main className={styles.doors} aria-label="Ways to see my work">
        <Link href="/player" className={`${styles.door} ${styles.player}`}>
          <h2>Play it like a video</h2>
          <p>Watch my three biggest projects.</p>
          <p className={styles.skill}>Made with Frontend Design</p>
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

        <Link href="/receipts" className={`${styles.door} ${styles.receipts}`}>
          <h2>Check the receipts</h2>
          <p>Pick a claim and see the numbers behind it.</p>
          <p className={styles.skill}>Made with Taste Skill</p>
          <span className={styles.art} aria-hidden="true">
            <span className={styles.slot} />
            <span className={styles.paper}>
              <span>
                <span>Before</span>
                <b>2 weeks</b>
              </span>
              <span>
                <span>After</span>
                <b>3 days</b>
              </span>
              <span className={styles.total}>
                <span>Saved</span>
                <b>11 days</b>
              </span>
            </span>
          </span>
        </Link>

        <Link href="/profile" className={`${styles.door} ${styles.profile}`}>
          <h2>Just read about me</h2>
          <p>Work, skills and a terminal, on one page.</p>
          <p className={styles.skill}>Made with Impeccable</p>
          <span className={styles.art}>
            <Image
              src={portrait}
              alt=""
              sizes="(max-width: 800px) 70vw, 420px"
              priority
              className={styles.portrait}
            />
          </span>
        </Link>

        <a href={links.resume} className={`${styles.door} ${styles.resume}`}>
          <h2>Skip to the resume</h2>
          <p>In a hurry? It&apos;s a PDF.</p>
          <span className={styles.art} aria-hidden="true">
            <span className={styles.sheet}>
              <b>Nikhil Duttaroy</b>
              {[92, 100, 74, 0, 100, 88, 96, 62, 0, 100, 80].map((width, i) => (
                <i key={i} style={{ width: `${width}%` }} />
              ))}
            </span>
          </span>
        </a>
      </main>
    </div>
  );
}
