import Link from "next/link";
import { type PageHref, viewOf } from "@/content/profile";
import styles from "./next.module.css";

/** The one step a page ends with, in the next page's colours. It has no Morph:
 *  the front page's door has that name, and arriving from there the browser
 *  would pair the two and leave the door's colour on top of the page. */
export function NextPage({
  to,
  hash = "",
  title,
  text,
}: {
  to: PageHref;
  hash?: string;
  title: string;
  text: string;
}) {
  const view = viewOf(to);

  return (
    <Link href={to + hash} className={`${styles.next} ${styles[view]}`}>
      <span>
        <strong>{title}</strong>
        {text}
      </span>
      <span aria-hidden="true" className={styles.arrow}>
        →
      </span>
    </Link>
  );
}
