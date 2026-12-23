import type { Claim } from "@/content/profile";
import styles from "./receipts.module.css";

interface ReceiptProps extends Pick<Claim, "shop" | "date" | "lines" | "total"> {
  how?: string;
  wide?: boolean;
}

export function Receipt({ shop, date, lines, total, how, wide }: ReceiptProps) {
  const Heading = wide ? "h3" : "h2";

  return (
    <div>
      <div className={styles.slot} />
      <div className={styles.mouth}>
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
              <dd>{total[1]}</dd>
            </div>
          </dl>
          {how && <p className={styles.how}>{how}</p>}
        </article>
      </div>
    </div>
  );
}
