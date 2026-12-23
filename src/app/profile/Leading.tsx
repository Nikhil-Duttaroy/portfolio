import type { CSSProperties } from "react";
import { Seen } from "@/components/motion/Seen";
import shell from "@/components/view/view.module.css";
import { Merging } from "./Merging";
import styles from "./profile.module.css";

const STEPS = [
  {
    title: "Work next to everyone",
    text: "I build features too, so I run into the same problems the team does.",
  },
  {
    title: "Ask what would help",
    text: "Then I ask what they make of a problem, and what they'd do about it.",
  },
  {
    title: "Try it small",
    text: "I use their idea on my own work first, with mine added. If it helps, one or two teammates try it too.",
  },
  {
    title: "Make it our standard",
    text: "If it works for them as well, I show everyone. Once the team agrees, it's how we all work.",
  },
];

/** A team of ten. The first dot is me, and coral marks an idea: who has one,
 *  who is trying it and, in the end, who works that way. */
const TEAM = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

export function Leading() {
  return (
    <section id="leading" className={`${shell.wrap} ${styles.section}`}>
      <h2>How I lead</h2>
      <p className={styles.lead}>
        I work as one of the team first. That&apos;s where I find out what slows
        us down.
      </p>
      <ol className={styles.steps}>
        {STEPS.map(({ title, text }, step) => (
          <li key={title}>
            <Seen className={styles.team} hidden>
              {TEAM.map((i) => (
                <i
                  key={i}
                  data-idea={hasIdea(step, i) || undefined}
                  style={{ "--i": i } as CSSProperties}
                />
              ))}
            </Seen>
            <h3>{title}</h3>
            <p>{text}</p>
          </li>
        ))}
      </ol>
      <Merging />
      <p className={styles.standard}>
        The SDKs everything is built from came from me too. So did the workflows
        that help us use AI effectively, which I also mentor people on.
      </p>
    </section>
  );
}

const hasIdea = (step: number, dot: number) =>
  [false, [3, 6, 8].includes(dot), [0, 3, 7].includes(dot), true][step];

export function SaidNo() {
  return (
    <section className={`${shell.wrap} ${styles.section} ${styles.split}`}>
      <h2>A design I said no to</h2>
      <div className={styles.large}>
        <p>
          Our design team came up with a look based on iOS Liquid Glass, with a lot
          of animation. I turned it down, for two reasons.
        </p>
        <p>
          The app is cross-platform, so it has to work on Android too. And it&apos;s
          an expense app: people want to get the job done and move on, so it
          can&apos;t be slow.
        </p>
      </div>
    </section>
  );
}
