// Run with `pnpm test`. Real questions, most of them once answered wrongly.
import assert from "node:assert/strict";
import { test } from "node:test";
import { pageIn, understand } from "./topics.ts";

const SKILLS = ["React", "React Native", "Next.js", "TypeScript", "Git", "Jenkins", "Claude"];
const about = (question) => understand(question, SKILLS);

const gets = (topic, ...questions) => {
  for (const question of questions) {
    assert.deepEqual(about(question), { topic }, question);
  }
};

test("a topic by name", () => {
  gets("proof", "proof");
  gets("mistakes", "mistakes");
});

test("naming Octane gets Octane, whatever else is in the question", () => {
  gets("octane", "octane", "what is octane?", "tell me about the vehicle tracker");
  gets("octane", "who uses octane?", "does octane track expenses?", "what's next for octane?");
  gets("octane", "did you use next.js for octane?", "did claude build octane?");
});

test("a tool gets a yes only when the question is about it", () => {
  assert.deepEqual(about("react native?"), { tools: ["React Native"] });
  assert.deepEqual(about("do you know next?"), { tools: ["Next.js"] });
  assert.deepEqual(about("react and typescript"), { tools: ["TypeScript", "React"] });
  assert.deepEqual(about("did you use typescript at jio?"), { stackAt: "Reliance Jio" });
  assert.equal(about("do you know python?"), "unlisted");
  gets("start", "what do you want to do next?", "what's next for you?", "is this your next job?");
  gets("qa", "how do you use git?", "what is your git flow?");
});

test("who made this site", () => {
  gets("site", "did claude build this", "who designed this page?", "is this ai generated?");
  gets("mine", "which parts did you write yourself?");
  gets("mistakes", "what did claude get wrong?");
  gets("ai", "how do you use ai?");
});

test("leading, leaving and failing", () => {
  gets("team", "who reports to you?", "how big is your team?", "do you mentor people?");
  gets("title", "are you a senior developer?");
  gets("rejected", "liquid glass", "why did you turn down liquid glass?");
  gets("leading", "how do you lead a team?");
  gets("start", "why are you leaving juspay?", "why did you leave jio?", "where do you see yourself in 5 years?");
  gets("failed", "what's a mistake you made?", "tell me about a failure");
});

test("the general ones", () => {
  gets("why", "what results did you get?", "what are you proud of?", "why should i hire you?");
  gets("juspay", "what is juspay?", "what does juspay do?");
  gets("title", "what is your title at juspay?");
  gets("speed", "lazy loading", "what's lcp?");
  gets("qa", "tell me about ci/cd");
  gets("about", "tell me about yourself");
  gets("users", "who uses the expense app?", "how many users does it have?", "how many people use it?");
  gets("mine", "what did you last code by hand?");
});

test("no answer beats a wrong one", () => {
  for (const question of [
    "can you talk to customers?",
    "do you work with designers?",
    "who are your customers?",
    "how do you check code claude writes?",
    "can you code without ai?",
    "do you write tests?",
    "cd somewhere",
  ]) {
    assert.equal(about(question), "unknown", question);
  }
});

test("commands that go to a page", () => {
  assert.equal(pageIn("open the player"), "player");
  assert.equal(pageIn("show me the player"), "player");
  assert.equal(pageIn("play the video"), "player");
  assert.equal(pageIn("open your work"), "work");
  assert.equal(pageIn("work"), "");
  assert.equal(pageIn("show me your work"), "");
  assert.equal(pageIn("cd receipts/"), "receipts");
  assert.equal(pageIn("cd .."), "home");
  assert.equal(pageIn("exit"), "home");
});
