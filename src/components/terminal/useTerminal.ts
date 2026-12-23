"use client";

import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import {
  backend,
  background,
  links,
  place,
  type ProjectId,
  projects,
  sideProjects,
  skills,
  team,
} from "@/content/profile";

const byId = (id: ProjectId) => {
  const { name, company, dates, story } = projects.find((p) => p.id === id)!;
  return `${name} (${company}, ${dates}): ${story}`;
};

const sideByName = (name: string) => {
  const { text, url, code } = sideProjects.find((p) => p.name === name)!;
  return `${name}: ${text}\nTry it: ${url}\nCode: ${code}`;
};

const ANSWERS: Record<string, string> = {
  help: "Ask about: work, projects, skills, experience, education, team, leading, qa, ai, sdk, backend, speed, size, users, mobile, sales, proof, numbers, code, resume, hire, contact\nOr by name: expense, jiostream, jiogames, mediamorph, textcollabo\nGo to: player, receipts, profile, original, home\nRead code: ls, then cat and a file name\nTab completes, up brings back the last one, clear clears",
  hello: "Hi! Ask me what I've built, what I work with, or how to reach me.",
  about: `I'm Nikhil, a frontend engineer in ${place}. I lead a team of ${team} at Juspay and pick up backend tasks too. Before that I spent three years on video at Reliance Jio.`,
  work: projects.map((p) => `${p.name} (${p.company}): ${p.result}`).join("\n"),
  projects: `At work:\n${projects.map((p) => `${p.name}: ${p.result}`).join("\n")}\n\nOn my own time:\n${sideProjects.map((p) => `${p.name}: ${p.text}`).join("\n")}`,
  expense: byId("expense"),
  jiostream: byId("stream"),
  jiogames: byId("watch"),
  mediamorph: sideByName("MediaMorph"),
  textcollabo: sideByName("TextCollabo"),
  backend: backend.text,
  skills: skills.map((s) => `${s.group}: ${s.items}`).join("\n"),
  speed:
    "JioGames Watch took 15 seconds to show its main content. One API call returned the layout and every video at once, so the page froze until all of it arrived. Pagination and caching the API came first, and barely changed the wait. So I drew the layout first, split the API so it answered in chunks, asked only for what was on screen and fetched the rest in the background. It came down to 1 second, measured in Chrome DevTools and Lighthouse.\nThe long version: type profile",
  sales: byId("stream"),
  proof:
    "Load time, 15 seconds to 1: Largest Contentful Paint, the moment the main content shows, measured in Chrome DevTools and Lighthouse.\nFeatures, 2 weeks to 3 days: working days, so 10 before and 3 after.\nThe 400%: reported by our sales team, from a low starting point. I don't have their exact before and after. My part was the player.\nEach one has a receipt: type receipts\nFor the other numbers on my resume, type numbers",
  numbers:
    "The two 50% figures on my resume come from our product team, and the 99.9% uptime from infra analytics. The 3x faster UI is an estimate from Lighthouse and our internal tooling.",
  sdk: "Every feature is its own SDK, with over-the-air updates, so any app can plug in only the ones it needs. Two layers sit underneath: Core is plain business logic, UI is our components and design system. A module stitches them together. Type cat claim.ts to see what a core looks like.",
  ai: "At Juspay I built workflows that help our developers use AI effectively, with rules and skills based on our design system. Features went from 2 weeks to 3 days.",
  mobile: "I build mobile apps with React Native and Expo. The expense app at Juspay runs on web and mobile.",
  users: "JioGames Watch had 500K+ people a month, and 1,000+ creators and admins ran it. The JioStream player handled 200K+ requests a day.",
  size: "The app I work on at Juspay was 130 MB. I got it down to 40 MB.",
  site: "I directed Claude to build this site, with a different design skill for each view. The idea, the facts and the final say are mine.\nRead the code: https://github.com/Nikhil-Duttaroy/portfolio",
  code: "This site: https://github.com/Nikhil-Duttaroy/portfolio\nMediaMorph: https://github.com/Nikhil-Duttaroy/Converter\nTextCollabo: https://github.com/Nikhil-Duttaroy/Online-Text-Collab\nOr read the demo files right here: type ls",
  title: `Software Development Engineer at Juspay, where I lead the frontend team of ${team}. It was the same title at Reliance Jio.`,
  experience: `${background.years}. Reliance Jio from 2022 to 2025, and Juspay since September 2025.`,
  education: `${background.degree}, ${background.school}, ${background.studied}.`,
  team: `I lead a frontend team of ${team} at Juspay. I designed the SDKs everything is built from, built the workflows that help the team use AI effectively and mentor people on them, and got us to test work before it's merged. Type qa for that story.`,
  leading:
    "I work as one of the team first, so I run into the same problems. I ask what would help and try it on my own work, with my ideas added. If it helps, one or two teammates try it too. Once the team agrees, it becomes our standard.\nFor an example, type qa",
  qa: "We used to merge work once it was reviewed, and QA tested it afterwards. When one feature had to go out, the work merged before it was usually still untested, so we cherry-picked its commits. I suggested we test first and merge only what passes, and updated Jenkins so several branches run in one deployment, at one address. QA tests them side by side, and demos run there too.\nTo see it drawn, type profile",
  rejected:
    "A look for the expense app based on iOS Liquid Glass, with a lot of animation. The app has to work on Android too, and an expense app can't be slow.\nFor what I sent back on this site, type mistakes",
  mistakes:
    "On this site, Claude's first front page was plain, its animations were stiff and the player flickered between chapters. I sent all three back. For the pictures, type receipts",
  where: `I'm based in ${place}. For remote work or moving, ask me directly: ${links.address}`,
  start: `I'd rather tell you that directly. Write to ${links.address}`,
  money: `That's one for a conversation. Write to ${links.address}`,
  why: "At Juspay I led an app from nothing to live in 1.5 months and got features from 2 weeks down to 3 days. At Jio I cut a load time from 15 seconds to 1 and built the video player behind what our sales team reported as a 400% rise in purchase conversions.",
  resume: "It's a PDF, and it's opening in a new tab.",
  hire: `I'd like to hear about it. Book 30 minutes: calendly.com/nsdr2000/30min\nOr write to ${links.address}`,
  contact: `${links.address}\nlinkedin.com/in/nikhil-duttaroy\ngithub.com/Nikhil-Duttaroy`,
  thanks: `Thanks for asking. Whenever you like: ${links.address}`,
  secret: "Oh no, you don't have root access...",
  sudo: "Root access granted...",
};

// Questions that name a tool but aren't about knowing it, such as "did you
// write this or did Claude?". They are looked at before the tools are.
const FIRST: [RegExp, string][] = [
  [/\b(reject(ed)?|turn(ed)? down|sa(y|id) no|sen[dt] back|push(ed)? back|disagreed?)\b/, "rejected"],
  [/\bclaude\b.*\b(wrong|mistakes?|bad(ly)?)\b/, "mistakes"],
  [/\bgit ?flow\b|\bcherry-?pick|\bbranching\b|\bhow\b.*\b(git|jenkins)\b/, "qa"],
  [/\bhow (do|did|would) you (lead|manage|run)\b|\b(leadership|management|leading)\b/, "leading"],
  [/\b(claude|ai)\b.*\b(this|site|portfolio|page)\b|\b(this|site|portfolio|page)\b.*\b(claude|ai)\b|\bclaude do\b/, "site"],
  [/\b(did (you|claude|ai)|who|was|is)\b.*\b(writ|wrote|cod|buil|design|ma[dk]e)\w*.*\b(this|site|portfolio|page|claude|ai)\b/, "site"],
  [/\b(source|repo(sitory)?|(your|the|see|read) code)\b/, "code"],
  [/\b(title|designation)\b/, "title"],
  [/\bmentor(s|ed|ing)?\b|\b(a|as|you|team) (.* )?(lead|leader|leading|manager|manage)\b/, "team"],
];

// How people ask for the same things. The first match wins, so the specific
// ones come before the general ones.
const ALSO: [RegExp, string][] = [
  [/\b(resume|cv|pdf)\b/, "resume"],
  [/\bwhy (you|should)\b|\bwhy\b.*\b(nikhil|hire)\b/, "why"],
  [/\b(can you (start|join)|start date|notice period|availability)\b/, "start"],
  [/\b(remote(ly)?|relocat(e|ing|ion)|on-?site|hybrid)\b/, "where"],
  [/\b(case stud(y|ies))\b/, "speed"],
  [/\b(app size|mb|smaller|lighter)\b/, "size"],
  [/\b(3x|uptime|numbers|figures)\b|\b50 ?%|\b99\.9/, "numbers"],
  [/\b(measured?|prove|proof|how (did|do) you know)\b/, "proof"],
  [/\b(qa|testers?|git ?flow|cherry-?pick(s|ed|ing)?|merg(e|es|ed|ing)|branch(es)?|ci|cd|pipelines?|deploy(s|ed|ing|ments?)?|releases?)\b/, "qa"],
  [/\b(sdks?|architecture|monorepo|plug|modules?|core|design systems?|components?)\b/, "sdk"],
  [/\b(expenses?|claims|travel|virtual cards?)\b/, "expense"],
  [/\b(jio ?stream|shoppable|hls(\.js)?|adaptive|bitrate|video player)\b/, "jiostream"],
  [/\b(jio ?games|watch)\b/, "jiogames"],
  [/\b(media ?morph|converter)\b/, "mediamorph"],
  [/\b(text ?collabo?)\b/, "textcollabo"],
  [/\b(ios|android|mobile)\b/, "mobile"],
  [/\byour (role|position|current job)\b/, "about"],
  [/\b(salary|pay|ctc|compensation)\b/, "money"],
  [/^(?!.*\bdid you\b).*\b(hire|hiring|job|roles?|available|call|book|open to)\b/, "hire"],
  [/\b(contact|e-?mail|linkedin|reach|message|github|talk|chat|phone)\b/, "contact"],
  [/\b(study|studied|education|degree|college|university|graduated?)\b/, "education"],
  [/\b(this|the|your) (web ?)?(site|page|portfolio)\b/, "site"],
  [/\b(back ?-?end|apis?|servers?)\b/, "backend"],
  [/\b(ai|gpt|llms?)\b/, "ai"],
  [/\b(speed|fast|faster|slow|load|loading|performance|lcp)\b/, "speed"],
  [/\b(sales|conversions?|revenue|purchases?|bundle)\b/, "sales"],
  [/\b(years?|experienced?|how long)\b/, "experience"],
  [/\b(users?|visitors|traffic|scale|audience)\b/, "users"],
  [/\b(team|manage|people|lead)\b/, "team"],
  [/\bsize\b/, "size"],
  [/\b(skills?|stack|tech|technologies|tools|languages?|frameworks?|work with)\b/, "skills"],
  [/\b(buil[dt]|made|shipped|projects?|portfolio|apps?)\b/, "projects"],
  [/\b(where|location|based|live|country|city|india)\b|\bare you in\b/, "where"],
  [/\b(work|works|worked|career|jobs|juspay|jio|company)\b/, "work"],
  [/\b(who|yourself|introduce|nikhil|your name|what do you do)\b/, "about"],
  [/^(hi|hello|hey|yo|namaste)\b/, "hello"],
  [/^(thanks?|thx|cheers|bye|cool|nice|great)\b/, "thanks"],
];

const SKILLS = skills.flatMap(({ items }) => items.split(", "));

// Short and other spellings of the tools above.
const NICKNAMES: Record<string, string> = {
  ts: "TypeScript",
  js: "JavaScript",
  next: "Next.js",
  nextjs: "Next.js",
  solid: "Solid.js",
  solidjs: "Solid.js",
  node: "Node.js",
  nodejs: "Node.js",
  tailwind: "Tailwind CSS",
  mongo: "MongoDB",
  copilot: "GitHub Copilot",
  azure: "Azure DevOps",
};

// Tools people ask about that aren't on the list. Saying so beats guessing.
const UNLISTED =
  /\b(flutter|angular|vue|svelte|graphql|jest|vitest|cypress|playwright|unit test(s|ing)?|testing tools?|python|java|golang|kotlin|swift|kubernetes|php|ruby|rust)\b/;
const NOT_LISTED = `Not something I list. Type skills to see what I work with, or ask me directly: ${links.address}`;

// What each company's work was built with.
const stackAt = (company: string) => {
  const used = projects
    .filter((p) => p.company === company)
    .flatMap((p) => p.stack.split(", "));
  return [...new Set(used)].join(", ");
};

/** The tools a question names. Longest first, so "react native" is not read
 *  as React. */
const toolsIn = (question: string) => {
  let rest = ` ${question.replace(/[?!,;:]/g, " ")} `;
  const names: [string, string][] = [
    ...SKILLS.map((name): [string, string] => [name.toLowerCase(), name]),
    ...Object.entries(NICKNAMES),
  ];
  const found = new Set<string>();
  for (const [word, name] of names.sort((a, b) => b[0].length - a[0].length)) {
    if (!rest.includes(` ${word} `)) continue;
    found.add(name);
    rest = rest.replaceAll(` ${word} `, "  ");
  }
  return [...found];
};

const answer = (question: string) => {
  if (Object.hasOwn(ANSWERS, question)) return { topic: question };
  const first = FIRST.find(([words]) => words.test(question))?.[1];
  if (first) return { topic: first };
  const tools = toolsIn(question);
  // "Did you use TypeScript at Jio?" gets what was used there, not a yes.
  const company = question.match(/\b(juspay|jio|reliance)\b/)?.[1];
  const asksWhatWith =
    tools.length || /\b(stack|tech|technologies|tools|languages?)\b/.test(question);
  if (company && asksWhatWith) {
    const name = company === "juspay" ? "Juspay" : "Reliance Jio";
    return { text: `My main projects at ${name} used ${stackAt(name)}.` };
  }
  // Only a question about knowing a tool gets a yes: a few words such as
  // "react native?", or one that asks what I use.
  const asksIfIKnow =
    question.split(" ").length < 4 ||
    /\b(you|your|know|use|used|using|experienced?|familiar)\b/.test(question);
  if (tools.length && asksIfIKnow) {
    return { text: `Yes, I work with ${tools.join(" and ")}. Type skills for the full list.` };
  }
  if (UNLISTED.test(question)) return { text: NOT_LISTED };
  const topic = ALSO.find(([words]) => words.test(question))?.[1];
  if (topic) return { topic };
  if (/\b(do you (know|use)|can you|have you used|familiar)\b/.test(question)) {
    return { text: NOT_LISTED };
  }
  return {
    text: `I don't have an answer for "${question}". Ask me directly at ${links.address}, or type help to see what I can answer here.`,
  };
};

// Pages the terminal can take you to.
const PLACES: Record<string, { path: string; name: string }> = {
  player: { path: "/player", name: "the player" },
  receipts: { path: "/receipts", name: "the receipts" },
  profile: { path: "/profile", name: "the profile" },
  original: { path: "/original", name: "the original site" },
  home: { path: "/", name: "the front page" },
};

const OPENS: Record<string, string> = {
  resume: links.resume,
  sudo: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
};

export interface Entry {
  id: number;
  command: string;
  output: string;
}

// What Tab can finish.
const COMMANDS = [...Object.keys(ANSWERS), ...Object.keys(PLACES), "clear", "ls"]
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
    const { topic, text } = answer(command);
    let output = topic ? ANSWERS[topic] : text!;
    const names = Object.keys(files);
    const wanted = command.replace(/^(cat|open) /, "");
    if (command === "ls") output = `${names.join("\n")}\nPrint one with cat.`;
    else if (command.startsWith("cat ") || command === "cat") {
      const name = names.find((file) => file.toLowerCase() === wanted);
      output = name
        ? files[name]
        : `No such file. There's ${names.join(" and ")}.`;
    }
    // "player", "open the player" and "go to player" all go there.
    const destination = command.replace(/^(open|go to|show|show me)( the)? /, "");

    const place = !command.startsWith("cat") && Object.hasOwn(PLACES, destination);

    if (place) {
      const { path, name } = PLACES[destination];
      output = `Opening ${name}.`;
      leaving.current = setTimeout(() => router.push(path), 400);
      // Clicking something else first calls it off. Capturing skips the click
      // that got us here, if it was one.
      window.addEventListener("click", () => clearTimeout(leaving.current), {
        capture: true,
        once: true,
      });
    } else if (topic && Object.hasOwn(OPENS, topic)) {
      window.open(OPENS[topic], "_blank", "noopener");
    }
    setLog((entries) =>
      [...entries, { id: Date.now(), command: typed, output }].slice(-keep)
    );
  };

  return { log, run };
}
