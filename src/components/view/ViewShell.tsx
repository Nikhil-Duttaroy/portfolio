import Link from "next/link";
import type { ReactNode } from "react";
import { Morph } from "@/components/motion/Morph";
import { links, place, type ViewHref, views } from "@/content/profile";
import styles from "./view.module.css";

interface ViewShellProps {
  view: ViewHref;
  /** Sets the view's colours and fonts. See the variables in view.module.css. */
  className: string;
  /** Closing question above the contact buttons. */
  ask: string;
  /** Shares the header's background, for example a hero. */
  hero?: ReactNode;
  children: ReactNode;
}

/** The header, contact band and credit that all three views have in common. */
export function ViewShell({
  view,
  className,
  ask,
  hero,
  children,
}: ViewShellProps) {
  const current = views.find((v) => v.href === view)!;
  const [first, second] = views.filter((v) => v.href !== view);

  return (
    <Morph view={view.slice(1) as "player" | "receipts" | "profile"}>
      <div className={`${styles.shell} ${className}`}>
        <a href="#main" className={styles.skip}>
          Skip to content
        </a>
        <header className={styles.top}>
          <div className={`${styles.wrap} ${styles.header}`}>
            <Link href="/" className={styles.name}>
              Nikhil Duttaroy
            </Link>
            <nav aria-label="Main" className={styles.nav}>
              {/* The profile has these two in full, so the others link there. */}
              <Link href="/profile#work">Work</Link>
              <Link href="/profile#projects">Projects</Link>
              <a href={links.resume}>Resume</a>
              <a href="#contact">Contact</a>
            </nav>
            <Link href="/" className={styles.change}>
              Change view
            </Link>
          </div>
        </header>
        <main id="main" tabIndex={-1} className={styles.main}>
          {hero && <div className={styles.hero}>{hero}</div>}
          {children}
          <section id="contact" className={styles.contact}>
            <div className={`${styles.wrap} ${styles.contactInner}`}>
              <h2>{ask}</h2>
              <div>
                <div className={styles.buttons}>
                  <a href={links.call} className={styles.primary}>
                    Book a 30-minute call
                  </a>
                  <a href={links.email} className={styles.secondary}>
                    Send an email
                  </a>
                </div>
                <p className={styles.place}>
                  I&apos;m based in {place}.{" "}
                  <a href={links.email}>{links.address}</a>
                </p>
                <p className={styles.social}>
                  <a href={links.linkedin}>LinkedIn</a>
                  <a href={links.github}>GitHub</a>
                  <a href={links.instagram}>Instagram</a>
                </p>
              </div>
            </div>
          </section>
        </main>
        <footer className={styles.footer}>
          <p className={styles.wrap}>
            I directed Claude to build this view with{" "}
            <a href={current.source}>{current.skill}</a>, a design skill. The idea,
            the facts and the final say are mine. Try{" "}
            <Link href={first.href}>{first.name}</Link>, made with {first.skill}, or{" "}
            <Link href={second.href}>{second.name}</Link>, made with{" "}
            {second.skill}. There&apos;s also <Link href="/terminal">a terminal</Link>{" "}
            and <Link href="/original">the original site</Link>.
          </p>
        </footer>
      </div>
    </Morph>
  );
}
