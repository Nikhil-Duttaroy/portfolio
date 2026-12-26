import Link from "next/link";
import { onest } from "@/app/fonts";
import { links, type PageHref, pages } from "@/content/profile";
import styles from "./menu.module.css";

/** The menu that every page has, with the page you're on marked. It takes its
 *  colours from --ink and --ground. */
export function Menu({ current }: { current?: PageHref }) {
  return (
    <div className={`${styles.menu} ${onest.className}`}>
      <Link href="/" className={styles.name} transitionTypes={["home"]}>
        Nikhil Duttaroy
      </Link>
      <nav aria-label="Main" className={styles.pages}>
        {pages.map(({ href, name }) => (
          <Link
            key={href}
            href={href}
            aria-current={href === current ? "page" : undefined}
          >
            {name}
          </Link>
        ))}
        <a href={links.resume}>Resume</a>
      </nav>
      <a href={links.call} className={styles.call}>
        Book a call
      </a>
    </div>
  );
}
