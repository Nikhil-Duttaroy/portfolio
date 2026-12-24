// The facts that the entry page, /work, /receipts and /player share.
// Headlines and section text live in each page.

export const team = "9–10";
export const place = "Mumbai, India";

// The joiners stop "9–10" from breaking across two lines.
export const teamSize = team.replace("–", "\u2060–\u2060");

export const links = {
  resume: "/Nikhil_Duttaroy.pdf",
  call: "https://calendly.com/nsdr2000/30min",
  email: "mailto:nsdr2000@gmail.com",
  address: "nsdr2000@gmail.com",
  github: "https://github.com/Nikhil-Duttaroy",
  linkedin: "https://www.linkedin.com/in/nikhil-duttaroy/",
  instagram: "https://ig.me/m/nikhilduttaroy",
};

export type PageHref = "/work" | "/player" | "/receipts";

/** What a page is called in styles and page transitions. */
export const viewOf = (href: PageHref) =>
  href.slice(1) as "work" | "player" | "receipts";

interface Page {
  href: PageHref;
  /** The one name it has, in the menu and on its door. */
  name: string;
  /** Where it sends its reader at the end. The last page ends at the contact
   *  buttons, which every page has. */
  next?: { to: PageHref; hash?: string; title: string; text: string };
}

/** The pages in the menu, in its order. */
export const pages: Page[] = [
  {
    href: "/work",
    name: "Work",
    next: {
      to: "/receipts",
      title: "Next, my receipts",
      text: "What each result was before and after, and which part was mine.",
    },
  },
  { href: "/receipts", name: "Receipts" },
  {
    href: "/player",
    name: "Player",
    next: {
      to: "/work",
      hash: "#stream",
      title: "Next, my work",
      text: "Start with JioStream, the product I built the real player for.",
    },
  },
];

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
  /** Where its numbers are. */
  receipt: `/receipts#${string}`;
  url?: string;
  /** Its longer story or a small working version, on this site. */
  more: { href: string; text: string };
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
      "Claims, travel requests and virtual cards, on web and mobile. I lead the frontend team, designed the SDKs it's built from, and built the workflows that help our developers use AI effectively. New features went from 2 weeks to 3 days. I also cut the app from 130 MB to 40 MB.",
    stack: "React Native, Expo, React, TypeScript, ReScript, Haskell",
    receipt: "/receipts#launch",
    more: { href: "/work#sdk", text: "See how the SDKs fit together" },
  },
  {
    id: "stream",
    name: "JioStream",
    company: "Reliance Jio",
    dates: "2022 to 2025",
    result: "Conversions up 400%, reported by sales",
    short:
      "A 4K player people can buy from. Sales reported conversions up 400%, and the bundle shrank 90%.",
    story:
      "Video you can shop from. I built a 4K player on hls.js that adapts to the viewer's bandwidth, and widgets of about 100 KB each. Our sales team reported purchase conversions up 400%. The bundle is 90% smaller than the older version, partly from moving it from Next.js to Solid JS.",
    stack: "Solid JS, Next.js, hls.js, Node.js, MongoDB",
    receipt: "/receipts#sales",
    url: "https://stream.jio/",
    more: { href: "/player#adapt", text: "Try a small version of the player" },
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
      "Live game streaming for 500K+ people a month, with the tools that 1,000+ creators and admins used to run it. The main content took 15 seconds to show, and I got it down to 1 by changing both the page and the API behind it.",
    stack: "React, Next.js, Solid JS, React Native",
    receipt: "/receipts#load",
    more: { href: "/work#loading", text: "See how I fixed it" },
  },
];

export const background = {
  years: "4+ years",
  degree: "BE in Information Technology",
  school: "Mumbai University",
  studied: "2018 to 2022",
};

export const backend = {
  title: "I'm handy on the backend too",
  text: "At Juspay I also pick up backend tasks. At Jio I built a bulk upload API that took in 50K+ products in one go, and split the JioGames Watch API so the page could load in pieces.",
};

export const sideProjects = [
  {
    name: "MediaMorph",
    text: "Converts video, audio and images in your browser, with no server involved. Built with Next.js and FFmpeg.",
    url: "https://mediamorph.netlify.app/",
    code: "https://github.com/Nikhil-Duttaroy/Converter",
  },
  {
    name: "TextCollabo",
    text: "A code editor several people can type in at once, over WebSockets. It sleeps when nobody's there, so give it a minute to wake up.",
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
  /** Where the longer story is. */
  more?: { href: string; text: string };
}

export const claims: Claim[] = [
  {
    id: "speed",
    claim: "Features ship in 3 days instead of 2 weeks",
    where: "Juspay",
    shop: "Juspay",
    date: "Sept 2025 to now",
    lines: [
      ["Before", "10 working days"],
      ["After", "3 working days"],
      ["My part", "The AI workflows"],
    ],
    total: ["Saved", "7 days"],
    how: "I built workflows that help our developers use AI effectively. The rules and skills in them come from our design system, so AI reuses the components we have.",
  },
  {
    id: "launch",
    claim: "An expense app, live in 1.5 months",
    where: "Juspay",
    shop: "Juspay",
    date: "Sept 2025 to now",
    lines: [
      ["Started from", "Nothing"],
      ["Frontend team", "9–10 people"],
      ["Runs on", "Web and mobile"],
      ["My part", "Lead, SDK design"],
    ],
    total: ["Time to live", "1.5 months"],
    how: "It covers claims, travel requests and virtual cards. Each one is an SDK that other apps can use too.",
    more: { href: "/work#sdk", text: "See how the SDKs fit together" },
  },
  {
    id: "size",
    claim: "App size down from 130 MB to 40 MB",
    where: "Juspay",
    shop: "Juspay",
    date: "Sept 2025 to now",
    lines: [
      ["Before", "130 MB"],
      ["After", "40 MB"],
      ["My part", "Made it smaller"],
    ],
    total: ["Lighter by", "90 MB"],
    how: "Less than a third of the size, so it downloads faster and takes up less room on people's phones.",
  },
  {
    id: "sales",
    claim: "Purchase conversions up 400%, reported by sales",
    where: "JioStream",
    shop: "JioStream",
    date: "Reliance Jio, 2022 to 2025",
    lines: [
      ["Reported by", "Our sales team"],
      ["Started from", "A low base"],
      ["Daily requests", "200K+"],
      ["My part", "The video player"],
    ],
    total: ["Conversions", "+400%"],
    how: "The player runs on hls.js, streams up to 4K, adapts to the viewer's connection, and lets people buy without leaving the video.",
    more: { href: "/player#adapt", text: "Try a small version of it" },
  },
  {
    id: "bundle",
    claim: "The same product in a 90% smaller bundle",
    where: "JioStream",
    shop: "JioStream",
    date: "Reliance Jio, 2022 to 2025",
    lines: [
      ["Compared with", "Our older version"],
      ["Before", "Next.js"],
      ["After", "Solid JS"],
      ["Each widget", "About 100 KB"],
    ],
    total: ["Bundle size", "90% less"],
    how: "Moving from Next.js to Solid JS was part of it, not all of it.",
  },
  {
    id: "load",
    claim: "Load time down from 15 seconds to 1",
    where: "JioGames Watch",
    shop: "JioGames Watch",
    date: "Reliance Jio, 2022 to 2025",
    lines: [
      ["Before", "One call for it all"],
      ["After", "What's on screen first"],
      ["Measured as", "Main content shown"],
      ["Checked in", "Lighthouse, DevTools"],
      ["My part", "The page and the API"],
    ],
    total: ["15 seconds to", "1 second"],
    how: "The page used to freeze until every layout and video had arrived, even the ones nobody had scrolled to. Pagination and caching came first, and barely helped.",
    more: { href: "/work#loading", text: "Read how I fixed it" },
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
      ["Reported by", "Our product team"],
      ["At Juspay now", "Backend tasks too"],
      ["My part", "Built the API"],
    ],
    total: ["In one go", "50K+ products"],
    how: "Frontend is my main job. When a feature needs work behind the interface, I can do that as well.",
  },
  {
    id: "site",
    claim: "I directed Claude to build this site",
    where: "This site",
    shop: "This site",
    date: "December 2026",
    lines: [
      ["Built by", "Claude"],
      ["First front page", "Sent back"],
      ["Stiff animations", "Sent back"],
      ["Player flicker", "Sent back"],
    ],
    total: ["Final say", "Mine"],
    how: "The first front page had four equal doors, and three of them named the tool that made them. It looked plain, and it talked about tools instead of work.",
    more: {
      href: "https://github.com/Nikhil-Duttaroy/portfolio",
      text: "Read the code",
    },
  },
];
