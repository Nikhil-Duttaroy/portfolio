"use client";

import { Fragment, type MouseEvent, type ReactNode, useState } from "react";
import { flushSync } from "react-dom";
import { claims } from "@/content/profile";
import { Receipt } from "./Receipt";
import styles from "./receipts.module.css";

export function ClaimPicker({ children }: { children: ReactNode }) {
  const [openId, setOpenId] = useState(claims[0].id);

  const pick = (event: MouseEvent<HTMLButtonElement>, id: string) => {
    // On phones the receipt sits under its claim, so closing one further up
    // would pull the tapped button off the screen. Hold it where it was.
    const button = event.currentTarget;
    const before = button.getBoundingClientRect().top;
    flushSync(() => setOpenId(id));
    window.scrollBy(0, button.getBoundingClientRect().top - before);
  };

  return (
    <div className={styles.picker}>
      <div className={styles.intro}>{children}</div>
      {claims.map((claim) => {
        const open = claim.id === openId;
        return (
          <Fragment key={claim.id}>
            <button
              type="button"
              className={styles.claim}
              aria-expanded={open}
              aria-controls={open ? `receipt-${claim.id}` : undefined}
              onClick={(event) => pick(event, claim.id)}
            >
              <span>{claim.claim}</span>
              <span>{claim.where}</span>
            </button>
            {open && (
              <div id={`receipt-${claim.id}`} className={styles.receipt}>
                <Receipt {...claim} />
              </div>
            )}
          </Fragment>
        );
      })}
    </div>
  );
}
