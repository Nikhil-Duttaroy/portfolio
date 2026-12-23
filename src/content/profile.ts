// Every fact shown on the entry page, /player, /receipts and /profile lives here.
// Change it once and all of them stay in step.

// The joiners stop "9–10" from breaking across two lines.
export const teamSize = "9\u2060–\u206010";

export const links = {
  resume: "/Nikhil_Duttaroy.pdf",
  call: "https://calendly.com/nsdr2000/30min",
  email: "mailto:nsdr2000@gmail.com",
  github: "https://github.com/Nikhil-Duttaroy",
  linkedin: "https://www.linkedin.com/in/nikhil-duttaroy/",
  instagram: "https://ig.me/m/nikhilduttaroy",
};

// Nikhil directed Claude to build each view from the facts in this file, using one design skill per view.
export const views = [
  {
    href: "/player",
    skill: "Frontend Design",
    source: "https://github.com/anthropics/skills",
  },
  {
    href: "/receipts",
    skill: "Taste Skill",
    source: "https://github.com/Leonxlnx/taste-skill",
  },
  {
    href: "/profile",
    skill: "Impeccable",
    source: "https://github.com/pbakaus/impeccable",
  },
] as const;

export type ViewHref = (typeof views)[number]["href"];

export type ProjectId = "expense" | "stream" | "watch";

export interface Project {
  id: ProjectId;
  name: string;
  company: string;
  dates: string;
  result: string;
  short: string;
  story: string;
  stack: string;
  url?: string;
}

export const projects: Project[] = [
  {
    id: "expense",
    name: "Expense Management",
    company: "Juspay",
    dates: "Sept 2025 to now",
    result: "Live in 1.5 months",
    short:
      "I lead the frontend team. We went from nothing to live in 1.5 months, on web and mobile.",
    story:
      "Claims, travel requests and virtual cards, on web and mobile. I designed each module as its own SDK, so the interface can change without rewriting the logic. Our AI rules and skills took new features from 2 weeks to 3 days.",
    stack: "React Native, Expo, React, TypeScript, ReScript, Haskell",
  },
  {
    id: "stream",
    name: "JioStream",
    company: "Reliance Jio",
    dates: "2022 to 2025",
    result: "90% smaller bundle",
    short:
      "A 4K player and small widgets that let people buy from inside a video. The bundle came out 90% smaller.",
    story:
      "Video you can shop from. I built a 4K player that adapts to the viewer's bandwidth, and widgets of about 100 KB each. Together they handle 200K+ requests a day.",
    stack: "Solid JS, Next.js, Node.js, MongoDB",
    url: "https://stream.jio/",
  },
  {
    id: "watch",
    name: "JioGames Watch",
    company: "Reliance Jio",
    dates: "2022 to 2025",
    result: "Load time from 15 seconds to 1",
    short:
      "Live game streaming for 500K+ people a month. I cut the main load time from 15 seconds to 1.",
    story:
      "Live game streaming for 500K+ people a month, with the tools that 1,000+ creators and admins use to run it. I cut the time to show the main content from 15 seconds to 1.",
    stack: "React, Next.js, Solid JS, React Native",
    url: "https://watch.jiogames.com/",
  },
];

export const backend = {
  title: "I'm handy on the backend too",
  text: "At Juspay I also pick up backend tasks. At Jio I built a bulk upload API that took in 50K+ products in one go.",
};

export const sideProjects = [
  {
    name: "MediaMorph",
    text: "Converts video, audio and images in your browser, with no server involved.",
    url: "https://mediamorph.netlify.app/",
    code: "https://github.com/Nikhil-Duttaroy/Converter",
  },
  {
    name: "TextCollabo",
    text: "A code editor several people can type in at once, over WebSockets.",
    url: "https://textcollabo.onrender.com/",
    code: "https://github.com/Nikhil-Duttaroy/Online-Text-Collab",
  },
];

export const skills = [
  {
    group: "Frontend",
    items:
      "React, Next.js, Solid.js, React Native, Expo, TypeScript, JavaScript, ReScript, Redux, Tailwind CSS, HTML, CSS",
  },
  { group: "Backend and data", items: "Node.js, Haskell, MongoDB, SQL" },
  { group: "Shipping", items: "Git, Jenkins, Docker, AWS, GCP, Azure DevOps" },
  { group: "Design and AI", items: "Figma, Claude, ChatGPT, GitHub Copilot" },
];

export interface Claim {
  id: string;
  claim: string;
  where: string;
  shop: string;
  date: string;
  lines: [label: string, value: string][];
  total: [label: string, value: string];
  how: string;
}

export const claims: Claim[] = [
  {
    id: "speed",
    claim: "Features ship in 3 days instead of 2 weeks",
    where: "Juspay",
    shop: "Juspay",
    date: "Sept 2025 to now",
    lines: [
      ["Before", "2 weeks"],
      ["After", "3 days"],
      ["Frontend team", "9–10 people"],
    ],
    total: ["Saved", "11 days"],
    how: "I wrote AI rules and skills from our design system, so tools reuse existing components instead of making new ones.",
  },
  {
    id: "launch",
    claim: "An expense app, live in 1.5 months",
    where: "Juspay",
    shop: "Juspay",
    date: "Sept 2025 to now",
    lines: [
      ["Started from", "Nothing"],
      ["Covers", "Claims, travel, cards"],
      ["Runs on", "Web and mobile"],
    ],
    total: ["Time to live", "1.5 months"],
    how: "Each module is its own SDK on a plain JavaScript core. I designed that so the interface can change without rewriting the logic.",
  },
  {
    id: "bundle",
    claim: "Shoppable video in a 90% smaller bundle",
    where: "JioStream",
    shop: "JioStream",
    date: "Reliance Jio, 2022 to 2025",
    lines: [
      ["Each widget", "About 100 KB"],
      ["Daily requests", "200K+"],
      ["Video", "Up to 4K"],
    ],
    total: ["Bundle size", "90% less"],
    how: "Built in Solid JS, with a player that adapts to the viewer's bandwidth as they watch.",
  },
  {
    id: "load",
    claim: "Load time down from 15 seconds to 1",
    where: "JioGames Watch",
    shop: "JioGames Watch",
    date: "Reliance Jio, 2022 to 2025",
    lines: [
      ["Before", "15 seconds"],
      ["After", "1 second"],
      ["Monthly users", "500K+"],
    ],
    total: ["Saved", "14 seconds"],
    how: "Measured as Largest Contentful Paint, the moment the main content shows up.",
  },
  {
    id: "backend",
    claim: "I can pick up the backend too",
    where: "Jio and Juspay",
    shop: "Bulk upload API",
    date: "Reliance Jio, 2022 to 2025",
    lines: [
      ["Takes in", "CSV files"],
      ["Manual effort", "50% less"],
      ["At Juspay now", "Backend tasks too"],
    ],
    total: ["In one go", "50K+ products"],
    how: "Frontend is my main job. When a feature needs work behind the interface, I can do that as well.",
  },
];
