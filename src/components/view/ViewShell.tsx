import type { ReactNode } from "react";
import { Morph } from "@/components/motion/Morph";
import { links, type PageHref, pages, place, viewOf } from "@/content/profile";
import { Also } from "./Also";
import { Menu } from "./Menu";
import { NextPage } from "./NextPage";
import styles from "./view.module.css";

interface ViewShellProps {
  view: PageHref;
  /** Sets the view's colours and fonts. See the variables in view.module.css. */
  className: string;
  /** Closing question above the contact buttons. */
  ask: string;
  /** Shares the header's background, for example a hero. */
  hero?: ReactNode;
  children: ReactNode;
}

/** The menu, the step to the next page and the contact band that all three
 *  views have in common. */
export function ViewShell({
  view,
  className,
  ask,
  hero,
  children,
}: ViewShellProps) {
  const next = pages.find((page) => page.href === view)?.next;

  return (
    <Morph view={viewOf(view)}>
      <div className={`${styles.shell} ${className}`}>
        <a href="#main" className={styles.skip}>
          Skip to content
        </a>
        <header className={styles.top}>
          <div className={styles.wrap}>
            <Menu current={view} />
          </div>
        </header>
        <main id="main" tabIndex={-1} className={styles.main}>
          {hero && <div className={styles.hero}>{hero}</div>}
          {children}
          {next && (
            <section className={styles.wrap}>
              <NextPage {...next} />
            </section>
          )}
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
            <Also here={view} />
          </p>
        </footer>
      </div>
    </Morph>
  );
}
