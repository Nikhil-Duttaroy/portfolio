"use client";

import {
  Fragment,
  type MouseEvent,
  type ReactNode,
  useEffect,
  useLayoutEffect,
  useState,
} from "react";
import { flushSync } from "react-dom";
import { claims } from "@/content/profile";
import { Drafts } from "./Drafts";
import { Receipt } from "./Receipt";
import styles from "./receipts.module.css";

// The one to start with: it says who reported it and how low it started.
const FIRST = "sales";

const idInHash = () =>
  claims.find(({ id }) => `#${id}` === window.location.hash)?.id;

export function ClaimPicker({ children }: { children: ReactNode }) {
  const [openId, setOpenId] = useState(FIRST);
  const [tornId, setTornId] = useState<string | null>(null);

  // Links such as /receipts#load open that claim, before the page is painted.
  // The hash is not the id of anything, or the browser would scroll there
  // while the wrong receipt is still open. After a reload or the back button,
  // the browser returns to where the visitor was, so only a new link moves the
  // page.
  const [linked, setLinked] = useState<{ id: string } | null>(null);
  useLayoutEffect(() => {
    const id = idInHash();
    if (!id) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- only the browser knows the hash
    setOpenId(id);
    if (!window.history.state?.opened) setLinked({ id });
  }, []);

  // The same for a link on this page. If it names the open claim, it's that
  // link pressed again and not the back button: every claim opened here puts
  // itself in the address.
  useEffect(() => {
    const follow = () => {
      const id = idInHash();
      if (!id) {
        // Back to this page without a claim in the address, not off to another.
        if (window.location.pathname === "/receipts") setOpenId(FIRST);
        return;
      }
      setOpenId(id);
      if (id === openId || !window.history.state?.opened) setLinked({ id });
    };
    window.addEventListener("popstate", follow);
    return () => window.removeEventListener("popstate", follow);
  }, [openId]);

  // On phones the claim can be far down. On wider screens its receipt is at
  // the top, in the second column.
  useLayoutEffect(() => {
    if (!linked) return;
    if (matchMedia("(min-width: 960px)").matches) {
      window.scrollTo({ top: 0, behavior: "instant" });
    } else {
      document
        .querySelector(`[aria-controls="receipt-${linked.id}"]`)!
        .scrollIntoView({ behavior: "instant" });
    }
    window.history.replaceState({ opened: true }, "");
  }, [linked]);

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
    // Beside the claims, one that is taller than the list can't stay in view. Under
    // its claim, one that ends below the screen needs the room above it.
    const receipt = document.getElementById(`receipt-${id}`)!;
    const { top, bottom } = receipt.getBoundingClientRect();
    const behavior = calm ? "instant" : "smooth";
    if (matchMedia("(min-width: 960px)").matches) {
      if (top < 0) receipt.scrollIntoView({ behavior });
    } else if (bottom > window.innerHeight) {
      button.scrollIntoView({ behavior });
    }
    // So that a reload or a copied link opens this one.
    window.history.replaceState({ opened: true }, "", `#${id}`);
  };

  return (
    <div className={styles.picker}>
      <div className={styles.intro}>{children}</div>
      {claims.map((claim) => {
        const open = claim.id === openId;
        return (
          <Fragment key={claim.id}>
            <h2>
              <button
                type="button"
                className={styles.claim}
                aria-expanded={open}
                aria-controls={`receipt-${claim.id}`}
                onClick={(event) => pick(event, claim.id)}
              >
                <span>{claim.claim}</span> <span>{claim.where}</span>
              </button>
            </h2>
            {/* Closed receipts stay in the page so search engines can read them.
                The key prints a receipt afresh each time it opens. */}
            <div
              id={`receipt-${claim.id}`}
              className={styles.receipt}
              hidden={!open}
            >
              <Receipt key={String(open)} {...claim}>
                {claim.id === "site" && <Drafts />}
              </Receipt>
            </div>
            {claim.id === tornId && !open && (
              <div className={`${styles.receipt} ${styles.torn}`} aria-hidden="true" inert>
                <Receipt {...claim}>{claim.id === "site" && <Drafts />}</Receipt>
              </div>
            )}
          </Fragment>
        );
      })}
    </div>
  );
}
