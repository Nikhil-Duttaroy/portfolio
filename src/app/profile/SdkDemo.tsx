"use client";

import { useState } from "react";
import styles from "./stories.module.css";

const MODULES = ["claims", "travel", "cards"] as const;
type Module = (typeof MODULES)[number];

const NAMES: Record<Module, string> = {
  claims: "Claims",
  travel: "Travel requests",
  cards: "Virtual cards",
};

const APPS = [
  { id: "ours", name: "Our app", folder: "our-app" },
  { id: "theirs", name: "Someone else's app", folder: null },
] as const;

/** Pick the features an app needs and watch them plug into its shell. */
export function SdkDemo() {
  const [app, setApp] = useState<(typeof APPS)[number]>(APPS[0]);
  const [used, setUsed] = useState<readonly Module[]>(MODULES);

  const toggle = (module: Module) =>
    setUsed((now) =>
      now.includes(module)
        ? now.filter((one) => one !== module)
        : MODULES.filter((one) => one === module || now.includes(one))
    );

  const pickApp = (next: (typeof APPS)[number]) => {
    setApp(next);
    setUsed(next.id === "ours" ? MODULES : ["travel"]);
  };

  return (
    <div className={styles.sdk}>
      <div className={styles.pickers}>
        <fieldset>
          <legend>Whose app is it?</legend>
          {APPS.map((option) => (
            <label key={option.id}>
              <input
                type="radio"
                name="app"
                checked={option === app}
                onChange={() => pickApp(option)}
              />
              {option.name}
            </label>
          ))}
        </fieldset>
        <fieldset>
          <legend>What does it need?</legend>
          {MODULES.map((module) => (
            <label key={module}>
              <input
                type="checkbox"
                checked={used.includes(module)}
                onChange={() => toggle(module)}
              />
              {NAMES[module]}
            </label>
          ))}
        </fieldset>
      </div>

      <div className={styles.stackup} aria-hidden="true">
        <div className={styles.appShell} data-app={app.id}>
          <p>{app.name}</p>
          <div className={styles.slots}>
            {MODULES.map((module) => (
              <span key={module}>
                <b data-in={used.includes(module)}>{NAMES[module]}</b>
              </span>
            ))}
          </div>
        </div>
        <div className={styles.layers}>
          <p>
            <b>UI</b> components and design system
          </p>
          <p>
            <b>Core</b> business logic, no framework
          </p>
        </div>
      </div>

      <pre className={styles.tree} tabIndex={0} aria-label="The monorepo">
        <span>modules/</span>
        <span>{"  core/"}</span>
        <span>{"  ui/"}</span>
        {MODULES.map((module) => (
          <span key={module} data-off={!used.includes(module)}>
            {`  ${module}/`}
          </span>
        ))}
        <span>apps/</span>
        <span>
          {app.folder ? `  ${app.folder}/` : "  (they bring their own)"}
        </span>
      </pre>
    </div>
  );
}
