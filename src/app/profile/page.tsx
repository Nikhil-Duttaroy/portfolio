import type { Metadata } from "next";
import Image from "next/image";
import { ViewShell } from "@/components/view/ViewShell";
import {
  backend,
  links,
  projects,
  sideProjects,
  skills,
  teamSize,
} from "@/content/profile";
import portrait from "../../../public/assets/Nikhil.jpeg";
import { fira, onest } from "../fonts";
import { AskTerminal } from "./AskTerminal";
import { OpenFromHash } from "./OpenFromHash";
import shell from "@/components/view/view.module.css";
import styles from "./profile.module.css";

export const metadata: Metadata = {
  title: "Profile",
  description:
    "Nikhil Duttaroy's work at Juspay and Reliance Jio, side projects and skills, on one page.",
};

export default function ProfileView() {
  return (
    <ViewShell
      view="/profile"
      className={`${onest.className} ${fira.variable} ${styles.view}`}
      ask="Hiring, or have something to build?"
      hero={
        <section className={styles.hero}>
          <div className={styles.heroText}>
            <h1>I&apos;m Nikhil. I build the frontend and lead the team doing it.</h1>
            <p>
              Right now that&apos;s an expense app at Juspay with a team of{" "}
              {teamSize}. Before that, video commerce and live streaming at Reliance
              Jio.
            </p>
            <div className={styles.heroLinks}>
              <a href="#work">See my work</a>
              <a href={links.resume}>Open my resume</a>
            </div>
          </div>
          <div className={styles.portrait}>
            <Image
              src={portrait}
              alt="Nikhil Duttaroy, smiling, in a dark blazer"
              sizes="(max-width: 900px) 100vw, 640px"
              priority
            />
          </div>
        </section>
      }
    >
      <section id="work" className={`${shell.wrap} ${styles.section}`}>
        <h2>Work</h2>
        <OpenFromHash />
        <div className={styles.work}>
          {projects.map((project, index) => (
            <details key={project.id} id={project.id} open={index === 0}>
              <summary>
                <h3>{project.name}</h3>
                <span>{project.result}</span>
                <svg viewBox="0 0 20 20" aria-hidden="true">
                  <path d="M4 7l6 6 6-6" />
                </svg>
              </summary>
              <div className={styles.detail}>
                <p>{project.story}</p>
                <div>
                  <p>
                    <strong>
                      {project.company}, {project.dates}
                    </strong>
                  </p>
                  <p>{project.stack}</p>
                  {project.url && (
                    <a href={project.url}>Visit {project.name}</a>
                  )}
                </div>
              </div>
            </details>
          ))}
        </div>
      </section>

      <section className={`${shell.wrap} ${styles.section} ${styles.split}`}>
        <h2>{backend.title}</h2>
        <p className={styles.large}>{backend.text}</p>
      </section>

      <section
        id="projects"
        className={`${shell.wrap} ${styles.section} ${styles.split}`}
      >
        <h2>On my own time</h2>
        <ul className={styles.side}>
          {sideProjects.map((project) => (
            <li key={project.name}>
              <h3>{project.name}</h3>
              <p>{project.text}</p>
              <p className={styles.sideLinks}>
                <a href={project.url}>Try {project.name}</a>
                <a href={project.code}>See its code</a>
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section className={`${shell.wrap} ${styles.section} ${styles.split}`}>
        <h2>What I work with</h2>
        <dl className={styles.skills}>
          {skills.map((skill) => (
            <div key={skill.group}>
              <dt>{skill.group}</dt>
              <dd>{skill.items}</dd>
            </div>
          ))}
        </dl>
      </section>

      <AskTerminal />
    </ViewShell>
  );
}
