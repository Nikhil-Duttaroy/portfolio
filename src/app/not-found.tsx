import Link from "next/link";
import { links } from "@/content/profile";
import styles from "./entry.module.css";
import { onest } from "./fonts";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main className={`${styles.page} ${styles.lost} ${onest.variable}`}>
      <h1>Even with AI, I haven&apos;t built this page.</h1>
      <p>These ones exist:</p>
      <ul>
        <li>
          <Link href="/">The front page</Link>
        </li>
        <li>
          <Link href="/work">My work</Link>
        </li>
        <li>
          <Link href="/receipts">My receipts</Link>
        </li>
        <li>
          <Link href="/player">My video player</Link>
        </li>
        <li>
          <a href={links.resume}>My resume</a>
        </li>
      </ul>
    </main>
  );
}
