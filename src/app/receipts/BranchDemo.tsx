"use client";

import { useState } from "react";
import { Choices } from "./Choices";
import styles from "./receipts.module.css";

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
  const [branch, setBranch] = useState<Branch>("main");
  const page = PAGES[branch];

  return (
    <div className={styles.demo}>
      <Choices
        label="Branch"
        options={BRANCHES}
        value={branch}
        onChange={setBranch}
      />
      <div className={styles.browser} data-branch={branch}>
        <p className={styles.address}>expense-qa.example</p>
        <div className={styles.build}>
          <p>{page.title}</p>
          {page.rows.map((row) => (
            <span key={row}>{row}</span>
          ))}
        </div>
        <p className={styles.cookie}>Cookie: branch={branch}</p>
      </div>
      <p className={styles.sample}>The link and branch names are samples.</p>
    </div>
  );
}
