import ConnectCard from "@/components/ConnectCard.component";
import ExperienceCounter from "@/components/ExperinceCounter.component";
import IntroCard from "@/components/IntroCard.component";
import ProjectCounter from "@/components/ProjectCounter.component";
import ProjectsCard from "@/components/ProjectsCard.component";
import SocialCard from "@/components/SocialCard.component";
import TechStackCard from "@/components/TechStackCard.component";
import { Terminal } from "@/components/Terminal.component";
import type { Metadata } from "next";
import { fira } from "../fonts";

// The first version of this site, kept for reference and hidden from search.
export const metadata: Metadata = {
  title: "Original version",
  robots: { index: false },
};

export default function Home() {
  return (
    <div className={`original ${fira.className}`}>
    <div className=" w-full h-dvh p-12 2xl:p-24 flex flex-col landscapes:flex landscapes:flex-col landscapes:h-full lg:grid lg:grid-cols-12 lg:grid-rows-9 gap-4 bg-darkBackground">
      <IntroCard />
      <ProjectCounter />
      <ExperienceCounter />
      <TechStackCard />
      <SocialCard />
      <ProjectsCard />
      <ConnectCard />
      {/* Terminal Popup Button */}
      <Terminal />
    </div>
    </div>
  );
}
