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
  links,
  place,
  type Project,
  type ProjectId,
  projects,
  sideProjects,
  skills,
  teamSize,
} from "@/content/profile";
import { profileSchema } from "@/content/schema";
import { share } from "@/content/share";
import { demoFiles } from "@/demos/source";
import jioStream from "../../../public/assets/JioStream.png";
import jioWatch from "../../../public/assets/JioWatch.png";
import mediaMorph from "../../../public/assets/MediaMorphInUse.png";
import portrait from "../../../public/assets/NikhilCutout.png";
import textCollabo from "../../../public/assets/TextCollaboInUse.png";
import { fira, onest } from "../fonts";
import { AskTerminal } from "./AskTerminal";
import { Leading, SaidNo } from "./Leading";
import { LoadingStory, SdkStory } from "./Stories";
import { OpenFromHash } from "./OpenFromHash";
import { WorkRow } from "./WorkRow";
import shell from "@/components/view/view.module.css";
import styles from "./profile.module.css";

const SHOTS: Record<string, StaticImageData> = {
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
  "A React Native expense app and its SDKs at Juspay, shoppable 4K video and live streaming at Reliance Jio, side projects and skills.",
  "/profile"
);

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
              {teamSize}, in React Native, React and TypeScript. Before that, video
              commerce and live streaming at Reliance Jio.
            </p>
            <p className={styles.facts}>
              {place}. {background.years} of experience.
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
                {(project.demo || project.url) && (
                  <p className={styles.rowLinks}>
                    {project.demo && (
                      <Link href={project.demo.href}>{project.demo.text}</Link>
                    )}
                    {project.url && (
                      <a href={project.url}>Visit {project.name}</a>
                    )}
                  </p>
                )}
              </div>
              <LiveChapter id={project.id} />
            </WorkRow>
          ))}
        </div>
      </section>

      <Leading />
      <SaidNo />

      <LoadingStory />
      <SdkStory />

      <section className={`${shell.wrap} ${styles.section} ${styles.split}`}>
        <h2>{backend.title}</h2>
        <p className={styles.large}>{backend.text}</p>
      </section>

      <section className={`${shell.wrap} ${styles.section} ${styles.split}`}>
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
        id="projects"
        className={`${shell.wrap} ${styles.section} ${styles.split}`}
      >
        <h2>On my own time</h2>
        <ul className={styles.side}>
          {sideProjects.map((project) => (
            <li key={project.name}>
              <a href={project.url} className={styles.window} tabIndex={-1}>
                <Image
                  src={SHOTS[project.name]}
                  alt={`${project.name} in use`}
                  sizes="(max-width: 760px) 90vw, 360px"
                />
              </a>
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

      <AskTerminal files={demoFiles()} />
      <Schema data={profileSchema} />
    </ViewShell>
  );
}
