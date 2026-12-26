"use client";

import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import {
  backend,
  background,
  expenseUsers,
  links,
  place,
  type ProjectId,
  projects,
  sideProjects,
  skills,
  team,
} from "@/content/profile";
import { pageIn, type Topic, TOPICS, understand } from "./topics";

const byId = (id: ProjectId) => {
  const { name, company, dates, story } = projects.find((p) => p.id === id)!;
  return `${name} (${company}, ${dates}): ${story}`;
};

const sideByName = (name: string) => {
  const { text, url, signIn, code } = sideProjects.find(
    (p) => p.name === name,
  )!;
  return `${name}: ${text}\n${signIn ? "Live site" : "Try it"}: ${url}\nCode: ${code}`;
};

const ANSWERS: Record<Topic, string> = {
  help: "Ask about: work, projects, skills, experience, education, team, leading, qa, ai, sdk, backend, speed, size, users, mobile, sales, proof, numbers, code, resume, hire, contact\nOr by name: expense, jiostream, jiogames, octane, mediamorph, textcollabo\nGo to: receipts, player, original, home\nRead code: ls, then cat and a file name\nTab completes, up brings back the last one, clear clears",
  hello: "Hi! Ask me what I've built, what I work with, or how to reach me.",
  about: `I'm Nikhil, a frontend engineer in ${place}. I'm the most senior developer on a frontend team of ${team} at Juspay, and I pick up backend tasks too. Before that I spent three years on video at Reliance Jio.`,
  work: projects.map((p) => `${p.name} (${p.company}): ${p.result}`).join("\n"),
  projects: `At work:\n${projects.map((p) => `${p.name}: ${p.result}`).join("\n")}\n\nOn my own time:\n${sideProjects.map((p) => `${p.name}: ${p.text}`).join("\n")}`,
  expense: byId("expense"),
  juspay:
    "Juspay is a payments company. I work on its expense app: claims, travel requests and virtual cards, on web and mobile. Type expense for my part in it.",
  jiostream: byId("stream"),
  jiogames: byId("watch"),
  octane: sideByName("Octane"),
  mediamorph: sideByName("MediaMorph"),
  textcollabo: sideByName("TextCollabo"),
  backend: backend.text,
  skills: skills.map((s) => `${s.group}: ${s.items}`).join("\n"),
  speed:
    "JioGames Watch took 15 seconds to show its main content. One API call returned the layout and every video at once, so the page froze until all of it arrived. Pagination and caching the API came first, and barely changed the wait. So I drew the layout first, split the API so it answered in chunks, asked only for what was on screen and fetched the rest in the background. It came down to 1 second, measured in Chrome DevTools and Lighthouse.\nThe long version is further up this page, under How 15 seconds became 1.",
  sales: byId("stream"),
  proof:
    "Load time, 15 seconds to 1: Largest Contentful Paint, the moment the main content shows, measured in Chrome DevTools and Lighthouse.\nFeatures, 2 weeks to 3 days: working days, so 10 before and 3 after. Several have gone live that way, and bugs stayed the same or went down.\nThe expense app, 1.5 months: from when we started to when it went live.\nThe 400%: reported by our sales team, from a low starting point. I don't have their exact before and after. My part was the player.\nEach one has a receipt: type receipts\nFor the other numbers on my resume, type numbers",
  numbers:
    "The two 50% figures on my resume come from our product team, and the 99.9% uptime from infra analytics. The 3x faster UI is an estimate from Lighthouse and our internal tooling.",
  sdk: "Every feature is its own SDK, with over-the-air updates, so any app can plug in only the ones it needs. Two layers sit underneath: Core is plain business logic, UI is our components and design system. A module stitches them together. Type cat claim.ts to see what a core looks like.",
  ai: "At Juspay I built workflows that help our developers use AI effectively, with rules and skills based on our design system. Features went from 2 weeks to 3 days, and bugs stayed the same or went down. Most of the team hands work to AI that way now, and has more time to think.",
  mobile: "I build mobile apps with React Native and Expo. The expense app at Juspay runs on web and mobile.",
  users: `${expenseUsers} use the expense app.\nJioGames Watch had 500K+ people a month, and 1,000+ creators and admins ran it. The JioStream player handled 200K+ requests a day.`,
  size: "The app I work on at Juspay was 130 MB. I got it down to 40 MB. The builds for simulators and 32-bit phones went, and a couple of lines of native code replaced whole packages. We import only what we need now, and minify it.",
  site: "I directed AI to build this site, demos included. The idea, the facts and the final say are mine.\nRead the code: https://github.com/Nikhil-Duttaroy/portfolio",
  mine: "On this site, AI wrote the code and I directed it. For the expense app, I wrote the first screens by hand: login, the listing and the camera. For the rest of my work, every receipt has a line called My part: type receipts.",
  code: "This site: https://github.com/Nikhil-Duttaroy/portfolio\nOctane: https://github.com/Nikhil-Duttaroy/Octane\nMediaMorph: https://github.com/Nikhil-Duttaroy/Converter\nTextCollabo: https://github.com/Nikhil-Duttaroy/Online-Text-Collab\nOr read the demo files right here: type ls",
  title: `Software Development Engineer at Juspay, where I'm the most senior developer on a frontend team of ${team}. It was the same title at Reliance Jio.`,
  experience: `${background.years}. Reliance Jio from 2022 to 2025, and Juspay since September 2025.`,
  education: `${background.degree}, ${background.school}, ${background.studied}.`,
  team: `I've been the most senior developer on a frontend team of ${team} since I joined Juspay in September 2025. The hierarchy is flat, so nobody reports to me. I designed the SDKs everything is built from, built the workflows that help the team use AI effectively and mentor people on them, and got us to test work before it's merged. Type qa for that story.`,
  leading:
    "I work as one of the team first, so I run into the same problems. I ask what would help and try it on my own work, with my ideas added. If it helps, one or two teammates try it too. Once the team agrees, it becomes our standard.\nFor an example, type qa",
  qa: "We used to merge work once it was reviewed, and QA tested it afterwards. When one feature was urgent, the work merged before it was usually still in QA, so we cherry-picked its commits. I suggested we test first and merge only what passes, and updated Jenkins so several branches run in one deployment, at one address. QA tests them side by side and signs off sooner, and demos run there too.\nIt's drawn further up this page, under Test first, then merge.",
  rejected:
    "A look for the expense app based on iOS Liquid Glass, with a lot of animation. The app has to work on Android too, and an expense app can't be slow. What we shipped is inspired by it, with lighter animations.\nFor what I sent back on this site, type mistakes",
  mistakes:
    "On this site, AI's first front page was plain, its animations were stiff and the player flickered between chapters. I sent all three back. For the pictures, type receipts",
  failed:
    "My first fix for JioGames Watch didn't work. I added pagination and cached the API, and the 15-second wait barely changed. Drawing the layout first and splitting the API is what brought it down. Type speed for the whole story.",
  where: `I'm based in ${place}. For remote work or moving, ask me directly: ${links.address}`,
  start: `I'd rather tell you that directly. Write to ${links.address}`,
  money: `That's one for a conversation. Write to ${links.address}`,
  why: "At Juspay our team took an app from nothing to live in 1.5 months, and workflows I built got features from 2 weeks down to 3 days. At Jio I cut a load time from 15 seconds to 1 and built the video player behind what our sales team reported as a 400% rise in purchase conversions.",
  resume: "It's a PDF, and it's opening in a new tab.",
  hire: `I'd like to hear about it. Book 30 minutes: calendly.com/nsdr2000/30min\nOr write to ${links.address}`,
  contact: `${links.address}\nlinkedin.com/in/nikhil-duttaroy\ngithub.com/Nikhil-Duttaroy`,
  thanks: `Thanks for asking. Whenever you like: ${links.address}`,
  secret: "Oh no, you don't have root access...",
  sudo: "Root access granted...",
  whoami: "visitor\nType about to see who I am.",
  pwd: "/home/visitor",
};

const SKILLS = skills.flatMap(({ items }) => items.split(", "));

// Pages the terminal can take you to.
const PLACES: Record<string, { path: string; name: string }> = {
  player: { path: "/player", name: "my video player" },
  receipts: { path: "/receipts", name: "my receipts" },
  work: { path: "/work", name: "my work" },
  original: { path: "/original", name: "my previous portfolio" },
  home: { path: "/", name: "the front page" },
};

const OPENS: Partial<Record<Topic, string>> = {
  resume: links.resume,
  sudo: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
};

const DIRECTLY = `ask me directly at ${links.address}`;

interface Reply {
  text: string;
  /** A page to go to. */
  path?: string;
  /** Something to open in a new tab. */
  link?: string;
}

/** What to say to a command, in small letters, and where it leads. */
const reply = (command: string, files: Record<string, string>): Reply => {
  const names = Object.keys(files);
  if (/^ls( -\w+)?$/.test(command)) {
    return { text: `${names.join("\n")}\nPrint one with cat.` };
  }
  const page = pageIn(command);
  if (Object.hasOwn(PLACES, page)) {
    const { path, name } = PLACES[page];
    return { text: `Opening ${name}.`, path };
  }
  if (command.startsWith("cd ")) {
    return { text: `No such page. There's ${Object.keys(PLACES).join(", ")}.` };
  }
  // The resume isn't one of the files, but it does open.
  if (/^cat\b(?!.*\bresume)/.test(command)) {
    const name = names.find((file) => command === `cat ${file.toLowerCase()}`);
    return {
      text: name ? files[name] : `No such file. There's ${names.join(" and ")}.`,
    };
  }

  const about = understand(command, SKILLS);
  if (about === "unlisted") {
    return { text: `Not something I list. Type skills to see what I work with, or ${DIRECTLY}` };
  }
  if (about === "unknown") {
    return {
      text: `I don't have an answer for "${command}". You can ${DIRECTLY}, or type help to see what I can answer here.`,
    };
  }
  if ("tools" in about) {
    return { text: `Yes, I work with ${about.tools.join(" and ")}. Type skills for the full list.` };
  }
  if ("stackAt" in about) {
    const used = projects
      .filter(({ company }) => company === about.stackAt)
      .flatMap(({ stack }) => stack.split(", "));
    return { text: `My main projects at ${about.stackAt} used ${[...new Set(used)].join(", ")}.` };
  }
  return { text: ANSWERS[about.topic], link: OPENS[about.topic] };
};

export interface Entry {
  id: number;
  command: string;
  output: string;
}

// What Tab can finish.
const COMMANDS = [...new Set([...TOPICS, ...Object.keys(PLACES), "clear", "ls"])]
  .filter((command) => command !== "secret")
  .sort();

/** Finishes a half-typed command when only one fits. */
export const complete = (typed: string, files: string[]) => {
  const all = [...COMMANDS, ...files.map((file) => `cat ${file}`)];
  const fits = all.filter((command) => command.startsWith(typed.toLowerCase()));
  return typed && fits.length === 1 ? fits[0] : null;
};

/** The terminal's memory and answers. `keep` limits how many answers stay;
 *  `files` are the ones it can print, by name. */
export function useTerminal(keep: number, files: Record<string, string>) {
  const router = useRouter();
  const leaving = useRef<ReturnType<typeof setTimeout>>(undefined);
  const [log, setLog] = useState<Entry[]>([
    { id: 0, command: "about", output: ANSWERS.about },
  ]);

  const run = (raw: string) => {
    const typed = raw.trim();
    const command = typed.toLowerCase();
    if (!command) return;
    clearTimeout(leaving.current);
    if (command === "clear") {
      setLog([]);
      return;
    }
    const { text: output, path, link } = reply(command, files);
    if (link) window.open(link, "_blank", "noopener");
    if (path) {
      leaving.current = setTimeout(() => router.push(path), 400);
      // Clicking something else first calls it off. Capturing skips the click
      // that got us here, if it was one.
      window.addEventListener("click", () => clearTimeout(leaving.current), {
        capture: true,
        once: true,
      });
    }
    setLog((entries) =>
      [...entries, { id: Date.now(), command: typed, output }].slice(-keep)
    );
  };

  return { log, run };
}
