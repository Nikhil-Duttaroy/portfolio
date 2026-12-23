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
          <Link href="/">All the ways to see my work</Link>
        </li>
        <li>
          <Link href="/profile">My work and skills on one page</Link>
        </li>
        <li>
          <a href={links.resume}>My resume</a>
        </li>
      </ul>
    </main>
  );
}
