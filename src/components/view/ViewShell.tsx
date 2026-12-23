import Link from "next/link";
import type { ReactNode } from "react";
import { links, type ViewHref, views } from "@/content/profile";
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
            <a href="#work">Work</a>
            <a href="#projects">Projects</a>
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
          <a href={current.source}>{current.skill}</a>, a design skill. Same AI
          and same facts, different skill: see what we made with{" "}
          <Link href={first.href}>{first.skill}</Link> and{" "}
          <Link href={second.href}>{second.skill}</Link>.
        </p>
      </footer>
    </div>
  );
}
