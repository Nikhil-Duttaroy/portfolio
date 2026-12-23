"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { useSeen } from "@/components/motion/Seen";
import type { Claim } from "@/content/profile";
import styles from "./receipts.module.css";

interface ReceiptProps extends Pick<Claim, "shop" | "date" | "lines" | "total" | "more"> {
  how?: string;
  wide?: boolean;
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
  wide,
  children,
}: ReceiptProps) {
  const Heading = wide ? "h3" : "h2";
  const [ref, seen] = useSeen<HTMLDivElement>(0.25);

  return (
    <div>
      <div className={styles.slot} />
      <div ref={ref} className={styles.mouth} data-seen={seen}>
        <article className={`${styles.paper} ${wide ? styles.wide : ""}`}>
          <Heading>{shop}</Heading>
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
