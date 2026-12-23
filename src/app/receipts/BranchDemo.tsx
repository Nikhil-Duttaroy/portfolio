"use client";

import type { CSSProperties } from "react";
import { Choices } from "./Choices";
import styles from "./receipts.module.css";
import { useTour } from "./useTour";

const BRANCHES = ["main", "travel-form", "card-limits"] as const;
type Branch = (typeof BRANCHES)[number];

const PAGES: Record<Branch, { title: string; rows: string[] }> = {
  main: { title: "Your claims", rows: ["Cab to client office", "Team lunch"] },
  "travel-form": {
    title: "New travel request",
    rows: ["Where are you going?", "When do you leave?"],
  },
  "card-limits": {
    title: "Virtual card",
    rows: ["Monthly limit", "Limit per payment"],
  },
};

export function BranchDemo() {
  const { ref, value: branch, pick } = useTour(BRANCHES);
  const page = PAGES[branch];

  return (
    <div ref={ref} className={styles.demo}>
      <Choices
        label="Branch"
        options={BRANCHES}
        value={branch}
        onChange={pick}
      />
      <div className={styles.browser} data-branch={branch}>
        <p className={styles.address}>expense-qa.example</p>
        <div className={styles.build}>
          <p key={page.title}>{page.title}</p>
          {page.rows.map((row, i) => (
            <span key={row} style={{ "--i": i + 1 } as CSSProperties}>
              {row}
            </span>
          ))}
        </div>
        <p className={styles.cookie}>Cookie: branch={branch}</p>
      </div>
      <p className={styles.sample}>The link and branch names are samples.</p>
    </div>
  );
}
