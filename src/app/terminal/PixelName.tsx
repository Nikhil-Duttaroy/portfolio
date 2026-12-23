import type { CSSProperties } from "react";
import styles from "./terminal.module.css";

const LETTERS: Record<string, string[]> = {
  N: ["10001", "11001", "10101", "10011", "10001"],
  I: ["111", "010", "010", "010", "111"],
  K: ["1001", "1010", "1100", "1010", "1001"],
  H: ["1001", "1001", "1111", "1001", "1001"],
  L: ["100", "100", "100", "100", "111"],
};

const rows = [0, 1, 2, 3, 4].map((y) =>
  [..."NIKHIL"].map((letter) => LETTERS[letter][y]).join("0")
);

/** NIKHIL in terminal blocks, drawn a column at a time. */
export function PixelName() {
  return (
    <svg
      viewBox={`0 0 ${rows[0].length * 10} 50`}
      className={styles.pixels}
      aria-hidden="true"
    >
      {rows.flatMap((row, y) =>
        [...row].map(
          (bit, x) =>
            bit === "1" && (
              <rect
                key={`${x}-${y}`}
                x={x * 10}
                y={y * 10}
                width="9"
                height="9"
                style={{ "--x": x } as CSSProperties}
              />
            )
        )
      )}
    </svg>
  );
}
