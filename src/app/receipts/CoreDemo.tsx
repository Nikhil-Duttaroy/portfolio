"use client";

import { useState } from "react";
import { checkClaim, LIMIT } from "@/demos/claim";
import { Choices } from "./Choices";
import styles from "./receipts.module.css";
import { useTour } from "./useTour";

const SCREENS = ["Web", "Mobile", "Watch"] as const;
const rupees = (amount: number) => `₹${amount.toLocaleString("en-IN")}`;

/** Three interfaces over one rules file. None of them knows the rules. */
export function CoreDemo() {
  const { ref, value: screen, pick, stop } = useTour(SCREENS);
  const [amount, setAmount] = useState(3200);
  const [receipt, setReceipt] = useState(true);
  const verdict = checkClaim({ amount, receipt });

  return (
    <div ref={ref} className={styles.demo}>
      <Choices
        label="Screen"
        options={SCREENS}
        value={screen}
        onChange={pick}
      />
      <div className={styles.stack}>
        <div
          className={styles.device}
          data-screen={screen}
          onPointerDown={stop}
          onKeyDown={stop}
        >
          <p>{screen === "Watch" ? "Claim" : "New claim"}</p>
          <label className={styles.amount}>
            <span>Amount</span>
            {/* Not an <output>: it would take the label from the slider. */}
            <b>{rupees(amount)}</b>
            <input
              type="range"
              min={200}
              max={9000}
              step={100}
              value={amount}
              aria-valuetext={rupees(amount)}
              onChange={(event) => setAmount(Number(event.target.value))}
            />
          </label>
          <label className={styles.tick}>
            <input
              type="checkbox"
              checked={receipt}
              onChange={(event) => setReceipt(event.target.checked)}
            />
            <span>{screen === "Watch" ? "Receipt" : "I have a receipt"}</span>
          </label>
          <strong
            key={verdict}
            className={verdict === "Approved" ? styles.yes : styles.no}
            aria-live="polite"
          >
            {verdict}
          </strong>
        </div>
        <div className={styles.core}>
          <strong>claim.ts</strong>
          <span>The same file under all three</span>
        </div>
      </div>
      <p className={styles.sample}>
        The rules are samples, such as the {rupees(LIMIT)} limit.
      </p>
    </div>
  );
}
