import type { Metadata } from "next";
import { ViewShell } from "@/components/view/ViewShell";
import shell from "@/components/view/view.module.css";
import {
  backend,
  projects,
  sideProjects,
  skills,
  teamSize,
} from "@/content/profile";
import { sofia, sofiaCondensed, sometype } from "../fonts";
import { BranchDemo } from "./BranchDemo";
import { ClaimPicker } from "./ClaimPicker";
import { Receipt } from "./Receipt";
import styles from "./receipts.module.css";
import { SwapDemo } from "./SwapDemo";

export const metadata: Metadata = {
  title: "Receipts",
  description:
    "Five claims about my work at Juspay and Reliance Jio, with the numbers behind each one.",
};

const jio = projects.filter((project) => project.company === "Reliance Jio");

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

      <section className={`${shell.wrap} ${styles.section} ${styles.proof}`}>
        <div>
          <h2>Swap the screen, the logic stays put</h2>
          <p>
            I designed each module of the expense app as its own SDK. The rules
            live in a JavaScript core with no framework, so we can change the
            interface without rewriting them.
          </p>
        </div>
        <SwapDemo />
      </section>

      <section
        className={`${shell.wrap} ${styles.section} ${styles.proof} ${styles.flipped}`}
      >
        <div>
          <h2>QA tests every branch from one link</h2>
          <p>
            I helped set up our Jenkins and Git workflow so testers can switch
            between branches without leaving the address they&apos;re on. A
            cookie or the browser&apos;s user agent decides which one they see.
          </p>
        </div>
        <BranchDemo />
      </section>

      <section className={`${shell.wrap} ${styles.section} ${styles.jio}`}>
        <h2>Three years of video came first</h2>
        {jio.map((project) => (
          <article key={project.id}>
            <h3>
              <a href={project.url}>{project.name}</a>
            </h3>
            <p>{project.story}</p>
          </article>
        ))}
      </section>

      <section className={`${shell.wrap} ${styles.section} ${styles.objection}`}>
        <h2>Is it only frontend? No.</h2>
        <p>{backend.text}</p>
      </section>

      <section
        id="projects"
        className={`${shell.wrap} ${styles.section} ${styles.projects}`}
      >
        <h2>Paid for with weekends</h2>
        <div>
          {sideProjects.map((project) => (
            <div key={project.name}>
              <h3>
                <a href={project.url}>{project.name}</a>
              </h3>
              <p>{project.text}</p>
            </div>
          ))}
        </div>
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
