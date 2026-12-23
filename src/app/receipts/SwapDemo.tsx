"use client";

import { useState } from "react";
import { Choices } from "./Choices";
import styles from "./receipts.module.css";

const SCREENS = ["Web", "Mobile"] as const;

export function SwapDemo() {
  const [screen, setScreen] = useState<(typeof SCREENS)[number]>("Web");

  return (
    <div className={styles.demo}>
      <Choices
        label="Screen"
        options={SCREENS}
        value={screen}
        onChange={setScreen}
      />
      <div className={styles.stack}>
        <div className={styles.device} data-screen={screen}>
          <p>New claim on {screen.toLowerCase()}</p>
          <span>Cab to client office</span>
          <span>Receipt attached</span>
        </div>
        <div className={styles.core}>
          <strong>The logic, in plain JavaScript</strong>
          <span>Same code under both</span>
        </div>
      </div>
    </div>
  );
}
