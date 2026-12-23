"use client";

import Link from "next/link";
import { Hints, TerminalPanel } from "@/components/terminal/TerminalPanel";
import { useTerminal } from "@/components/terminal/useTerminal";
import shell from "@/components/view/view.module.css";
import styles from "./profile.module.css";

const HINTS = ["work", "skills", "resume", "hire", "help"];
const KEEP = 3; // stops the panel from growing without end

export function AskTerminal({ files }: { files: Record<string, string> }) {
  const { log, run } = useTerminal(KEEP, files);

  return (
    <section className={styles.terminal}>
      <div className={`${shell.wrap} ${styles.terminalInner}`}>
        <div>
          <h2>Ask me here first</h2>
          <p>
            Type a question or a command. The terminal knows my work, my skills
            and how to reach me.
          </p>
          <Hints hints={HINTS} run={run} />
          <p className={styles.full}>
            <Link href="/terminal">Open it full screen</Link>
          </p>
        </div>
        <TerminalPanel log={log} run={run} files={Object.keys(files)} />
      </div>
    </section>
  );
}
