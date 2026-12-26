import type { CSSProperties } from "react";
import { Seen } from "@/components/motion/Seen";
import { BranchDemo } from "./BranchDemo";
import demos from "./demos.module.css";
import styles from "./merging.module.css";

const at = (step: number) => ({ "--step": step }) as CSSProperties;

interface WorkProps {
  /** How far across, in percent. */
  x: number;
  /** How far down, in pixels. */
  y: number;
  /** When it appears, counted from the first. */
  step: number;
  state?: "tested" | "untested" | "needed";
  /** When its tick appears, if that is later. */
  passes?: number;
}

/** One piece of work, somewhere between reviewed and live. */
function Work({ x, y, step, state = "tested", passes = step }: WorkProps) {
  return (
    <b
      className={styles.work}
      data-state={state}
      style={
        {
          "--x": `${x}%`,
          "--y": `${y}px`,
          "--step": step,
          "--passes": passes,
        } as CSSProperties
      }
    >
      {state !== "untested" && (
        <svg viewBox="0 0 16 16">
          <path d="m3.5 8.6 3 3 6-7" />
        </svg>
      )}
    </b>
  );
}

/** Stretches to the drawing's width. The heights are the drawing's pixels. */
const Lines = ({ step, d }: { step: number; d: string }) => (
  <svg
    className={styles.lines}
    style={at(step)}
    viewBox="0 0 100 196"
    preserveAspectRatio="none"
  >
    <path d={d} />
  </svg>
);

/** What we changed about merging, drawn, with the setup behind it to try. */
export function Merging() {
  return (
    <>
      <div className={styles.sides}>
        <div className={styles.before}>
          <Seen className={styles.flow} hidden>
            <Lines step={0} d="M0 60H100M0 158H100" />
            <span className={styles.main} style={at(0)}>
              Main
            </span>
            <span className={styles.untested} style={at(1)}>
              Still in QA
            </span>
            <span className={styles.needed} style={at(3)}>
              Needed now
            </span>
            <span className={styles.picked} style={at(4.5)}>
              Cherry-picked
            </span>
            <span className={styles.live} style={at(0)}>
              Live
            </span>
            <Work x={8} y={60} step={0} />
            <Work x={34} y={60} step={1} state="untested" />
            <Work x={56} y={60} step={2} state="untested" />
            <Work x={82} y={60} step={3} state="needed" />
            <i className={styles.path} style={at(4.5)} />
            <Work x={8} y={158} step={0} />
            <Work x={82} y={158} step={6} state="needed" />
          </Seen>
          <h3>Before</h3>
          <p>
            We merged work once it was reviewed, and QA tested it afterwards. When
            one feature was urgent, the work merged before it was usually still
            in QA, so we cherry-picked that feature&apos;s commits.
          </p>
        </div>

        <div className={styles.now}>
          <Seen className={styles.flow} hidden>
            <i className={styles.address} />
            <Lines
              step={0}
              d="M0 158H100M8 158C15 158 11 26 21 26H42M8 158C16 158 13 66 22 66H42M8 158C17 158 15 106 23 106H42"
            />
            <Lines
              step={7}
              d="M42 106H54C62 106 60 158 68 158M42 66H60C76 66 74 158 90 158"
            />
            <span className={styles.qa} style={at(3)}>
              QA, at one address
            </span>
            <span className={styles.mainBelow} style={at(0)}>
              Main
            </span>
            <Work x={8} y={158} step={0} />
            <Work x={42} y={26} step={3} state="untested" />
            <Work x={42} y={66} step={3} passes={6} />
            <Work x={42} y={106} step={3} passes={5} />
            <Work x={68} y={158} step={9} />
            <Work x={90} y={158} step={10} />
          </Seen>
          <h3>Now</h3>
          <p>
            I suggested we test first and merge only what passes. To make that
            work, I updated Jenkins so several branches run in one deployment, at
            one address. QA tests them side by side, and demos run there too,
            without anyone getting in the way.
          </p>
        </div>
      </div>
      <div className={demos.try} style={{ "--panel": "var(--tint-1)" } as CSSProperties}>
        <div>
          <h3>One link for every branch</h3>
          <p>
            A cookie or the browser&apos;s user agent decides which branch you see,
            so the address never changes. Pick one.
          </p>
        </div>
        <BranchDemo />
      </div>
    </>
  );
}
