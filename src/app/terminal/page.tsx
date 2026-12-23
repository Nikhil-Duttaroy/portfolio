import Link from "next/link";
import { Morph } from "@/components/motion/Morph";
import { links } from "@/content/profile";
import { share } from "@/content/share";
import { demoFiles } from "@/demos/source";
import { fira } from "../fonts";
import { FullTerminal } from "./FullTerminal";
import { PixelName } from "./PixelName";
import styles from "./terminal.module.css";

export const metadata = share(
  "Ask about my work in a terminal",
  "Type a question and get a short answer about my work at Juspay and Reliance Jio, what I work with, and how to reach me.",
  "/terminal"
);

export default function TerminalView() {
  return (
    <Morph view="terminal">
      <div className={`${styles.view} ${fira.className} ${fira.variable}`}>
        <header className={styles.header}>
          <nav aria-label="Main">
            <a href={links.resume}>Resume</a>
            <a href={links.call}>Book a call</a>
          </nav>
          <Link href="/" className={styles.change}>
            Change view
          </Link>
        </header>
        <main className={styles.main}>
          <div className={styles.title}>
            <PixelName />
            <h1>Nikhil&apos;s terminal. Ask about my work, or type help.</h1>
          </div>
          <FullTerminal files={demoFiles()} />
        </main>
      </div>
    </Morph>
  );
}
