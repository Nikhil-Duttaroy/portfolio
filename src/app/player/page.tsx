import type { Metadata } from "next";
import { ViewShell } from "@/components/view/ViewShell";
import { backend, sideProjects } from "@/content/profile";
import { archivo } from "../fonts";
import { CareerPlayer } from "./CareerPlayer";
import shell from "@/components/view/view.module.css";
import styles from "./player.module.css";

export const metadata: Metadata = {
  title: "Career player",
  description:
    "Drag through three projects: JioStream, JioGames Watch and Juspay's expense app.",
};

export default function PlayerView() {
  return (
    <ViewShell
      view="/player"
      className={`${archivo.className} ${styles.view}`}
      ask="Want to talk about a role or a project?"
    >
      <CareerPlayer />

      <section id="work" className={`${shell.wrap} ${styles.split}`}>
        <h2>What changed after I&nbsp;joined Juspay</h2>
        <div className={styles.changes}>
          <div>
            <h3>Features now take 3 days, down from 2 weeks</h3>
            <p>
              I wrote AI rules and skills from our design system, so tools reuse
              the components we already have and the interface stays consistent.
            </p>
          </div>
          <div>
            <h3>An expense app went live in 1.5 months</h3>
            <p>
              Claims, travel requests and virtual cards, on web and mobile,
              starting from nothing.
            </p>
          </div>
          <div>
            <h3>The interface can change without touching the logic</h3>
            <p>
              I designed each module as its own SDK on top of a plain JavaScript
              core.
            </p>
          </div>
        </div>
      </section>

      <section className={`${shell.wrap} ${styles.split}`}>
        <h2>{backend.title}</h2>
        <p className={styles.backend}>{backend.text}</p>
      </section>

      <section id="projects" className={`${shell.wrap} ${styles.projects}`}>
        <h2>Built on my own time</h2>
        <div className={styles.tiles}>
          {sideProjects.map((project) => (
            <a key={project.name} href={project.url}>
              <h3>{project.name}</h3>
              <p>{project.text}</p>
            </a>
          ))}
        </div>
      </section>
    </ViewShell>
  );
}
