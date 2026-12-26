import ConnectCard from "@/components/ConnectCard.component";
import ExperienceCounter from "@/components/ExperinceCounter.component";
import IntroCard from "@/components/IntroCard.component";
import ProjectCounter from "@/components/ProjectCounter.component";
import ProjectsCard from "@/components/ProjectsCard.component";
import SocialCard from "@/components/SocialCard.component";
import TechStackCard from "@/components/TechStackCard.component";
import { Terminal } from "@/components/Terminal.component";
import { CalmMotion } from "@/components/motion/CalmMotion";
import { Morph } from "@/components/motion/Morph";
import type { Metadata } from "next";
import Link from "next/link";
import { fira } from "../fonts";

// The first version of this site. Visitors reach it from the front page, but
// search engines should list the new one.
export const metadata: Metadata = {
  title: "My previous portfolio",
  robots: { index: false },
};

export default function Home() {
  return (
    <Morph view="original">
    <CalmMotion>
    <div className={`original relative ${fira.className}`}>
    <nav aria-label="Site">
    <Link
      href="/"
      className="absolute z-10 top-2 left-12 2xl:left-24 py-1 text-sm hover:text-primaryAccent underline underline-offset-4"
    >
      Back to the new site
    </Link>
    </nav>
    <main className=" w-full min-h-dvh lg:h-dvh p-12 2xl:p-24 flex flex-col landscapes:flex landscapes:flex-col landscapes:h-auto lg:grid lg:grid-cols-12 lg:grid-rows-9 gap-4 bg-darkBackground">
      <IntroCard />
      <ProjectCounter />
      <ExperienceCounter />
      <TechStackCard />
      <SocialCard />
      <ProjectsCard />
      <ConnectCard />
      {/* Terminal Popup Button */}
      <Terminal />
    </main>
    </div>
    </CalmMotion>
    </Morph>
  );
}
