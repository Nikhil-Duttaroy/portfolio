// Works out what a question in the terminal is about. What it then says is in
// useTerminal.ts. Nothing is imported here, so `pnpm test` can check it alone.

export const TOPICS = [
  "help",
  "hello",
  "about",
  "work",
  "projects",
  "expense",
  "juspay",
  "jiostream",
  "jiogames",
  "octane",
  "mediamorph",
  "textcollabo",
  "backend",
  "skills",
  "speed",
  "sales",
  "proof",
  "numbers",
  "sdk",
  "ai",
  "mobile",
  "users",
  "size",
  "site",
  "mine",
  "code",
  "title",
  "experience",
  "education",
  "team",
  "leading",
  "qa",
  "rejected",
  "mistakes",
  "failed",
  "where",
  "start",
  "money",
  "why",
  "resume",
  "hire",
  "contact",
  "thanks",
  "secret",
  "sudo",
  "whoami",
  "pwd",
] as const;

export type Topic = (typeof TOPICS)[number];

export type About =
  | { topic: Topic }
  /** Tools I work with, by name. */
  | { tools: string[] }
  /** What the work at a company was built with. */
  | { stackAt: "Juspay" | "Reliance Jio" }
  /** A tool I don't list. */
  | "unlisted"
  | "unknown";

// In both lists the first match wins, so the specific ones come before the
// general ones. These are looked at before the tools are, because some name a
// tool without asking about it, such as "did you write this or did Claude?".
const FIRST: [RegExp, Topic][] = [
  [/\b(octane|vehicles?)\b/, "octane"],
  [/\b(leav(e|ing)|left|see yourself)\b|\b(do|doing|what'?s|what is) next\b|\bnext (job|role|move|step)\b/, "start"],
  [/^(what('?s| is| does)|tell me about|about|who is) juspay\b/, "juspay"],
  [/\b(reject(ed)?|turn(ed)? down|sa(y|id) no|sen[dt] back|push(ed)? back|disagreed?|liquid glass)\b/, "rejected"],
  [/\bclaude\b.*\b(wrong|mistakes?|bad(ly)?)\b/, "mistakes"],
  [/\b(mistakes?|fail(ed|ures?)?|went wrong)\b/, "failed"],
  [/\breports? to you\b|\bdirect reports?\b|\bhierarchy\b/, "team"],
  [/\bwho uses\b|\bhow many (people|users|employees)\b.*\bus(e|es|ing)\b/, "users"],
  [/\bgit ?flow\b|\bcherry-?pick|\bbranching\b|\bhow\b.*\b(git|jenkins)\b/, "qa"],
  [/\bhow (do|did|would) you (lead|manage|run)\b|\b(leadership|management|leading)\b/, "leading"],
];

// Asked about how this site was made. Looked at after UNANSWERED.
const MADE: [RegExp, Topic][] = [
  [/\b(claude|ai)\b.*\b(this|site|portfolio|page)\b|\b(this|site|portfolio|page)\b.*\b(claude|ai)\b|\bclaude do\b/, "site"],
  [/\b(did (you|claude|ai)|who|was|is)\b.*\b(writ|wrote|cod|buil|design|ma[dk]e)\w*.*\b(this|site|portfolio|page|claude|ai)\b/, "site"],
  [/\b(write|wrote|written|code|coded|build|built|type|typed)\b.*\b(yourself|by hand)\b/, "mine"],
  [/\b(source|repo(sitory)?|(your|the|see|read) code)\b/, "code"],
  [/\b(title|designation|senior(ity)?)\b/, "title"],
  [/\bmentor(s|ed|ing)?\b|\b(a|as|you|team) (.* )?(lead|leader|leading|manager|manage)\b/, "team"],
];

// Things people ask that aren't written about anywhere on the site. No answer
// beats one that answers something else.
const UNANSWERED =
  /\b(customers?|clients?|designers?|product (managers?|owners?)|stakeholders?)\b|\btalk(ed|ing)? (to|with) (the |your )?users\b|\b(check|review|verify|trust)\b.*\b(ai|claude)\b|\bwithout (ai|claude)\b/;

const ALSO: [RegExp, Topic][] = [
  [/\b(resume|cv|pdf)\b/, "resume"],
  [/\b(results?|achiev\w+|accomplish\w*|impact|strengths?|proud(est)?)\b/, "why"],
  [/\bwhy (you|should)\b|\bwhy\b.*\b(nikhil|hire)\b/, "why"],
  [/\b(can you (start|join)|start date|notice period|availability)\b/, "start"],
  [/\b(remote(ly)?|relocat(e|ing|ion)|on-?site|hybrid)\b/, "where"],
  [/\b(case stud(y|ies))\b/, "speed"],
  [/\b(app size|mb|smaller|lighter)\b/, "size"],
  [/\b(3x|uptime|numbers|figures)\b|\b50 ?%|\b99\.9/, "numbers"],
  [/\b(measured?|prove|proof|how (did|do) you know)\b/, "proof"],
  [/\b(qa|testers?|merg(e|es|ed|ing)|branch(es)?|ci|ci\/cd|pipelines?|deploy(s|ed|ing|ments?)?|releases?)\b/, "qa"],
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
  [/\bvideos?\b/, "jiostream"],
  [/\b(buil[dt]|made|shipped|projects?|portfolio|apps?)\b/, "projects"],
  [/\b(where|location|based|live|country|city|india)\b|\bare you in\b/, "where"],
  [/\b(work|works|worked|career|jobs|juspay|jio|company)\b/, "work"],
  [/\b(who|yourself|introduce|nikhil|your name|what do you do)\b/, "about"],
  [/^(hi|hello|hey|yo|namaste)\b/, "hello"],
  [/^(thanks?|thx|cheers|bye|cool|nice|great)\b/, "thanks"],
];

// Short and other spellings of the tools I list.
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

const find = (list: [RegExp, Topic][], question: string) =>
  list.find(([words]) => words.test(question))?.[1];

/** The tools a question names. Longest first, so "react native" is not read
 *  as React. */
const toolsIn = (question: string, skills: string[]) => {
  let rest = ` ${question.replace(/[?!,;:]/g, " ")} `;
  const names: [string, string][] = [
    ...skills.map((name): [string, string] => [name.toLowerCase(), name]),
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

/** What a question, in small letters, is about. `skills` are the tools I list. */
export const understand = (question: string, skills: string[]): About => {
  const exact = TOPICS.find((topic) => topic === question);
  const first = exact ?? find(FIRST, question);
  if (first) return { topic: first };
  if (UNANSWERED.test(question)) return "unknown";
  const made = find(MADE, question);
  if (made) return { topic: made };

  const tools = toolsIn(question, skills);
  // "Did you use TypeScript at Jio?" gets what was used there, not a yes.
  const company = question.match(/\b(juspay|jio|reliance)\b/)?.[1];
  const asksWhatWith =
    tools.length || /\b(stack|tech|technologies|tools|languages?)\b/.test(question);
  if (company && asksWhatWith) {
    return { stackAt: company === "juspay" ? "Juspay" : "Reliance Jio" };
  }
  // Only a question about knowing a tool gets a yes: a few words such as
  // "react native?", or one that asks what I use.
  const asksIfIKnow =
    question.split(" ").length < 4 ||
    /\b(you|your|know|use|used|using|experienced?|familiar)\b/.test(question);
  if (tools.length && asksIfIKnow) return { tools };
  if (UNLISTED.test(question)) return "unlisted";

  const topic = find(ALSO, question);
  if (topic) return { topic };
  return /\b(do you (know|use)|can you|have you used|familiar)\b/.test(question)
    ? "unlisted"
    : "unknown";
};

/** The page a command asks for, such as "player", "open the player" or
 *  "cd receipts". It may not exist. */
export const pageIn = (command: string) => {
  if (/^(exit|quit|logout|cd( (\.\.|~|\/))?)$/.test(command)) return "home";
  const name = command
    .replace(/^(cd|open|go to|show me|show|play|watch)( the| your)? /, "")
    .replace(/[?!./]+$/, "");
  if (/^(play|video|movie|film)$/.test(name)) return "player";
  // Opened, "work" is the page with that name. On its own it's a question.
  if (/^(cd|open|go to) .*\bwork$/.test(command)) return "work";
  return name === "work" ? "" : name;
};
