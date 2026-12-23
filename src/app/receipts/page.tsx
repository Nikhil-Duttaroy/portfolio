import Link from "next/link";
import { Code } from "@/components/code/Code";
import { ViewShell } from "@/components/view/ViewShell";
import shell from "@/components/view/view.module.css";
import { skills, teamSize } from "@/content/profile";
import { share } from "@/content/share";
import { demoSource } from "@/demos/source";
import { sofia, sofiaCondensed, sometype } from "../fonts";
import { BranchDemo } from "./BranchDemo";
import { ClaimPicker } from "./ClaimPicker";
import { CoreDemo } from "./CoreDemo";
import { Receipt } from "./Receipt";
import styles from "./receipts.module.css";

export const metadata = share(
  "Results and the numbers behind them",
  "App size from 130 MB to 40 MB, load time from 15 seconds to 1, features in 3 days instead of 2 weeks. See which part was mine.",
  "/receipts"
);

export default function ReceiptsView() {
  return (
    <ViewShell
      view="/receipts"
      className={`${sofia.className} ${sofia.variable} ${sofiaCondensed.variable} ${sometype.variable} ${styles.view}`}
      ask="Have a role or a project in mind?"
    >
      <section id="work" className={shell.wrap}>
        <ClaimPicker>
          <h1>Every claim I make has a receipt.</h1>
          <p>
            I&apos;m Nikhil, a frontend engineer leading a team of {teamSize}{" "}
            at Juspay. We build the app people use to claim expenses, so it seemed
            fair to hold my own work to the same standard. Pick a claim.
          </p>
        </ClaimPicker>
      </section>

      <section
        id="core"
        className={`${shell.wrap} ${styles.section} ${styles.proof}`}
      >
        <div>
          <h2>Change the screen, keep the rules</h2>
          <p>
            Every module I design at Juspay keeps its rules in a core with no
            framework. Here is a tiny one, running. Move the amount, switch the
            screen, and the answer still comes from the same file.
          </p>
          <Code name="claim.ts" source={demoSource("claim.ts")} />
        </div>
        <CoreDemo />
      </section>

      <section
        id="qa"
        className={`${shell.wrap} ${styles.section} ${styles.proof} ${styles.flipped}`}
      >
        <div>
          <h2>QA tests every branch from one link</h2>
          <p>
            I updated our Jenkins setup so several branches run in one
            deployment, at one address. A cookie or the browser&apos;s user agent
            decides which one you see, so QA can test them side by side.
          </p>
          <p>
            <Link href="/profile#merging">Why we test before we merge</Link>
          </p>
        </div>
        <BranchDemo />
      </section>

      <section className={`${shell.wrap} ${styles.section}`}>
        <h2>Here is the full bill</h2>
        <div className={styles.bill}>
          <Receipt
            wide
            shop="Nikhil Duttaroy"
            date="What you get"
            lines={skills.map((skill) => [skill.group, skill.items])}
            total={["Experience", "4+ years"]}
          />
        </div>
      </section>
    </ViewShell>
  );
}
