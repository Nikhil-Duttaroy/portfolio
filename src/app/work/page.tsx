import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { LiveChapter } from "@/components/chapters/LiveChapter";
import { Seen } from "@/components/motion/Seen";
import { Schema } from "@/components/Schema";
import { ViewShell } from "@/components/view/ViewShell";
import {
  backend,
  background,
  place,
  type Project,
  type ProjectId,
  projects,
  sideProjects,
  skills,
  team,
  teamSize,
} from "@/content/profile";
import { workSchema } from "@/content/schema";
import { share } from "@/content/share";
import { demoFiles } from "@/demos/source";
import jioStream from "../../../public/assets/JioStream.png";
import jioWatch from "../../../public/assets/JioWatch.png";
import mediaMorph from "../../../public/assets/MediaMorphInUse.png";
import octane from "../../../public/assets/OctaneInUse.png";
import textCollabo from "../../../public/assets/TextCollaboInUse.png";
import { fira, onest } from "../fonts";
import { AskTerminal } from "./AskTerminal";
import { Leading, SaidNo } from "./Leading";
import { LoadingStory, MergingStory, SdkStory } from "./Stories";
import { OpenFromHash } from "./OpenFromHash";
import { WorkRow } from "./WorkRow";
import shell from "@/components/view/view.module.css";
import styles from "./work.module.css";

const SHOTS: Record<string, StaticImageData> = {
  Octane: octane,
  MediaMorph: mediaMorph,
  TextCollabo: textCollabo,
};

// These files are only 234px wide, so they are shown small to stay sharp.
const SCREENS: Partial<
  Record<ProjectId, { src: StaticImageData; alt: string }>
> = {
  stream: {
    src: jioStream,
    alt: "Four JioStream screens: a sales page, a live shopping video with chat, a phone preview and swipeable layouts",
  },
  watch: {
    src: jioWatch,
    alt: "Four JioGames Watch screens: the home page, the game library, sign-in and a game's page",
  },
};

function Screens({ project }: { project: Project }) {
  const screens = SCREENS[project.id];
  if (!screens) return null;

  return (
    <figure className={styles.screens}>
      <Image src={screens.src} alt={screens.alt} unoptimized />
      <figcaption>Real screens from {project.name}</figcaption>
    </figure>
  );
}

export const metadata = share(
  "Frontend work at Juspay and Reliance Jio",
  `How I lead a frontend team of ${team} at Juspay, Mumbai. A React Native expense app live in 1.5 months, and a 15-second load cut to 1 second.`,
  "/work"
);

export default function WorkView() {
  return (
    <ViewShell
      view="/work"
      className={`${onest.className} ${fira.variable} ${styles.view}`}
      ask="Hiring, or have something to build?"
      hero={
        <section className={`${shell.wrap} ${styles.hero}`}>
          <h1>I&apos;m Nikhil. I build the frontend and lead the team doing it.</h1>
          <p>
            Right now that&apos;s Juspay&apos;s expense app, with a team of{" "}
            {teamSize}. Before that, I spent three years on video at Reliance Jio.{" "}
            <b>
              {place}. {background.years} of experience.
            </b>
          </p>
          <nav aria-label="On this page" className={styles.contents}>
            <a href="#work">What I built</a>
            <a href="#leading">How I lead</a>
            <a href="#past">Experience</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Side projects</a>
            <a href="#how">How it works</a>
          </nav>
        </section>
      }
    >
      <section id="work" className={`${shell.wrap} ${styles.section}`}>
        <h2>What I built</h2>
        <OpenFromHash />
        <div className={styles.work}>
          {projects.map((project, index) => (
            <WorkRow
              key={project.id}
              id={project.id}
              open={index === 0}
              summary={
                <>
                  <h3>{project.name}</h3>
                  <span>{project.result}</span>
                </>
              }
            >
              <div>
                <p>
                  <strong>
                    {project.company}, {project.dates}
                  </strong>
                </p>
                <p className={styles.story}>{project.story}</p>
                <p>{project.stack}</p>
                <Screens project={project} />
                <p className={styles.rowLinks}>
                  <Link href={project.receipt}>Check the numbers</Link>
                  <Link href={project.more.href}>{project.more.text}</Link>
                  {project.url && (
                    <a href={project.url}>Visit {project.name}</a>
                  )}
                </p>
              </div>
              <LiveChapter id={project.id} />
            </WorkRow>
          ))}
        </div>
      </section>

      <Leading />
      <SaidNo />

      <section
        id="past"
        className={`${shell.wrap} ${styles.section} ${styles.split}`}
      >
        <h2>Experience and education</h2>
        <dl className={styles.past}>
          <div>
            <dt>{background.years} of frontend work</dt>
            <dd>
              Juspay since September 2025, and Reliance Jio from 2022 until then.
            </dd>
          </div>
          <div>
            <dt>{background.degree}</dt>
            <dd>
              {background.school}, {background.studied}.
            </dd>
          </div>
        </dl>
      </section>

      <section
        id="skills"
        className={`${shell.wrap} ${styles.section} ${styles.split}`}
      >
        <h2>Skills</h2>
        <dl className={styles.skills}>
          {skills.map((skill) => (
            <Seen key={skill.group}>
              <dt>{skill.group}</dt>
              {skill.items.split(", ").map((item, i) => (
                <dd key={item} style={{ "--i": i } as CSSProperties}>
                  {item}
                </dd>
              ))}
            </Seen>
          ))}
        </dl>
      </section>

      <section
        id="projects"
        className={`${shell.wrap} ${styles.section} ${styles.split}`}
      >
        <h2>Side projects, on my own time</h2>
        <ul className={styles.side}>
          {sideProjects.map((project) => (
            <li key={project.name}>
              <a
                href={project.url}
                className={styles.window}
                tabIndex={-1}
              >
                <Image
                  src={SHOTS[project.name]}
                  alt={`${project.name} in use`}
                  sizes="(max-width: 760px) 90vw, 360px"
                />
              </a>
              <div>
                <h3>{project.name}</h3>
                <p>{project.text}</p>
                <p className={styles.sideLinks}>
                  <a href={project.url}>
                    {project.signIn ? "See live site" : `Try ${project.name}`}
                  </a>
                  <a href={project.code}>See its code</a>
                </p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section id="how" className={styles.part}>
        <div className={`${shell.wrap} ${styles.split}`}>
          <h2>How it works</h2>
          <p className={styles.large}>
            From here on it&apos;s for engineers, with things to try. If that
            isn&apos;t you, <Link href="/receipts">my receipts</Link> are next.
          </p>
        </div>
      </section>

      <LoadingStory />
      <SdkStory />
      <MergingStory />

      <section className={`${shell.wrap} ${styles.section} ${styles.split}`}>
        <h2>{backend.title}</h2>
        <p className={styles.large}>{backend.text}</p>
      </section>

      <AskTerminal files={demoFiles()} />
      <Schema data={workSchema} />
    </ViewShell>
  );
}
