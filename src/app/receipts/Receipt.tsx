"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { useSeen } from "@/components/motion/Seen";
import type { Claim } from "@/content/profile";
import styles from "./receipts.module.css";

interface ReceiptProps extends Pick<Claim, "shop" | "date" | "lines" | "total" | "more"> {
  how?: string;
  /** Printed under the explanation. */
  children?: ReactNode;
}

export function Receipt({
  shop,
  date,
  lines,
  total,
  how,
  more,
  children,
}: ReceiptProps) {
  // A sliver is enough: on a short screen, little more fits under its claim.
  const [ref, seen] = useSeen<HTMLDivElement>(0.05);

  return (
    <div>
      <div className={styles.slot} />
      <div ref={ref} className={styles.mouth} data-seen={seen}>
        <article className={styles.paper}>
          <p className={styles.shop}>{shop}</p>
          <p className={styles.date}>{date}</p>
          <dl>
            {lines.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
            <div className={styles.total}>
              <dt>{total[0]}</dt>
              <dd>
                <mark>{total[1]}</mark>
              </dd>
            </div>
          </dl>
          {how && <p className={styles.how}>{how}</p>}
          {children}
          {more && (
            <Link href={more.href} className={styles.more}>
              {more.text}
            </Link>
          )}
        </article>
      </div>
    </div>
  );
}
