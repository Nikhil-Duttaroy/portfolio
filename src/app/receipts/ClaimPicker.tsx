"use client";

import {
  Fragment,
  type MouseEvent,
  type ReactNode,
  useEffect,
  useState,
} from "react";
import { flushSync } from "react-dom";
import { claims } from "@/content/profile";
import { Receipt } from "./Receipt";
import styles from "./receipts.module.css";

export function ClaimPicker({ children }: { children: ReactNode }) {
  const [openId, setOpenId] = useState(claims[0].id);
  const [tornId, setTornId] = useState<string | null>(null);

  useEffect(() => {
    if (!tornId) return;
    const timer = setTimeout(() => setTornId(null), 800);
    return () => clearTimeout(timer);
  }, [tornId, openId]);

  const pick = (event: MouseEvent<HTMLButtonElement>, id: string) => {
    // On phones the receipt sits under its claim, so closing one further up
    // would pull the tapped button off the screen. Hold it where it was.
    const button = event.currentTarget;
    const before = button.getBoundingClientRect().top;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    flushSync(() => {
      setOpenId(id);
      setTornId(calm || id === openId ? null : openId);
    });
    window.scrollBy({
      top: button.getBoundingClientRect().top - before,
      behavior: "instant",
    });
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
              aria-controls={`receipt-${claim.id}`}
              onClick={(event) => pick(event, claim.id)}
            >
              <span>{claim.claim}</span>
              <span>{claim.where}</span>
            </button>
            {/* Closed receipts stay in the page so search engines can read them.
                The key prints a receipt afresh each time it opens. */}
            <div
              id={`receipt-${claim.id}`}
              className={styles.receipt}
              hidden={!open}
            >
              <Receipt key={String(open)} {...claim} />
            </div>
            {claim.id === tornId && !open && (
              <div className={`${styles.receipt} ${styles.torn}`} aria-hidden="true" inert>
                <Receipt {...claim} />
              </div>
            )}
          </Fragment>
        );
      })}
    </div>
  );
}
