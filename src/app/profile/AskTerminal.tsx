"use client";

import { type FormEvent, useState } from "react";
import { backend, projects, sideProjects, skills } from "@/content/profile";
import shell from "@/components/view/view.module.css";
import styles from "./profile.module.css";

const HINTS = ["work", "backend", "skills", "contact", "help"];
const SHOWN = 3; // keeps the panel from growing without end

const ANSWERS: Record<string, string> = {
  help: "Try: about, work, backend, projects, skills, contact, clear",
  about: "Frontend engineer in India. I lead a team of 9–10 at Juspay.",
  work: projects.map((p) => `${p.name}: ${p.result}`).join("\n"),
  backend: backend.text,
  projects: sideProjects.map((p) => `${p.name}: ${p.text}`).join("\n"),
  skills: skills.map((s) => `${s.group}: ${s.items}`).join("\n"),
  contact: "nsdr2000@gmail.com\nlinkedin.com/in/nikhil-duttaroy",
  secret: "Oh no, you don't have root access...",
  sudo: "Root access granted...",
};

interface Entry {
  id: number;
  command: string;
  output: string;
}

export function AskTerminal() {
  const [value, setValue] = useState("");
  const [log, setLog] = useState<Entry[]>([
    { id: 0, command: "about", output: ANSWERS.about },
  ]);

  const run = (raw: string) => {
    const command = raw.trim().toLowerCase();
    setValue("");
    if (!command) return;
    if (command === "clear") {
      setLog([]);
      return;
    }
    if (command === "sudo") {
      window.open("https://www.youtube.com/watch?v=dQw4w9WgXcQ", "_blank");
    }
    const output = Object.hasOwn(ANSWERS, command)
      ? ANSWERS[command]
      : `I don't know "${command}". Type help to see what I can answer.`;
    setLog((entries) =>
      [...entries, { id: Date.now(), command, output }].slice(-SHOWN)
    );
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    run(value);
  };

  return (
    <section className={styles.terminal}>
      <div className={`${shell.wrap} ${styles.terminalInner}`}>
        <div>
          <h2>Prefer to type?</h2>
          <p>
            Ask the terminal. It knows my work, my skills and how to reach me.
          </p>
          <div className={styles.hints}>
            {HINTS.map((hint) => (
              <button key={hint} type="button" onClick={() => run(hint)}>
                {hint}
              </button>
            ))}
          </div>
        </div>
        <div className={styles.panel}>
          <div aria-live="polite">
            {log.map((entry) => (
              <div key={entry.id} className={styles.entry}>
                <p>visitor ~$ {entry.command}</p>
                <p>{entry.output}</p>
              </div>
            ))}
          </div>
          <form onSubmit={submit}>
            <label htmlFor="command">visitor ~$</label>
            <input
              id="command"
              value={value}
              onChange={(event) => setValue(event.target.value)}
              placeholder="type help"
              autoComplete="off"
              autoCapitalize="none"
              spellCheck={false}
            />
          </form>
        </div>
      </div>
    </section>
  );
}
