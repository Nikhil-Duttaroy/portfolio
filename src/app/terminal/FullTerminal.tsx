"use client";

import { Hints, TerminalPanel } from "@/components/terminal/TerminalPanel";
import { useTerminal } from "@/components/terminal/useTerminal";
import styles from "./terminal.module.css";

const HINTS = [
  "work",
  "speed",
  "sdk",
  "backend",
  "skills",
  "resume",
  "hire",
  "player",
  "original",
  "ls",
  "help",
];

export function FullTerminal({ files }: { files: Record<string, string> }) {
  const { log, run } = useTerminal(40, files);

  return (
    <>
      <div className={styles.screen}>
        <TerminalPanel log={log} run={run} files={Object.keys(files)} tall />
      </div>
      <div className={styles.hints}>
        <Hints hints={HINTS} run={run} />
      </div>
    </>
  );
}
