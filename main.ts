// Rule Roulette — The Hundred-Play Pitch Jam (make.fun entry)
// u-stephenc98-the-hundred-play-pitch-jam-03cea4bd
// Writes one four-line game pitch to /output/entry.txt.
// Node v24 native TypeScript, stdlib only.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The pitch: exactly four lines — Name, Hook, Core loop, Why replay.
// Replayability first: every run redraws the rules, the win condition,
// and the map, so the player must re-learn the game each time.
const ENTRY = [
  "Name: Rule Roulette",
  "Hook: Every run secretly redraws the win condition, the controls, and the scoring, so the first thing you do is figure out what game you are playing this time.",
  "Core loop: In the first 30 seconds you grab one tool, test it on three glowing doors, and chase the door whose rule pays off before the timer reshuffles everything.",
  "Why replay: No two runs share the same rules, win condition, or map, and each run unlocks a new rule card for the deck, so run 100 still surprises you.",
].join("\n");

const MAX_CHARS = 800;
const MAX_WORDS = 120;

// Count code points, not UTF-16 units.
function charCount(s: string): number {
  return [...s].length;
}

function wordCount(s: string): number {
  const words = s.trim().split(/\s+/).filter((w) => w.length > 0);
  return words.length;
}

const chars = charCount(ENTRY);
const words = wordCount(ENTRY);

if (ENTRY.length === 0 || ENTRY.trim().length === 0) {
  throw new Error("entry is empty or only whitespace");
}
const lines = ENTRY.split("\n");
if (lines.length !== 4) {
  throw new Error(`entry must be exactly 4 lines, got ${lines.length}`);
}
for (const [i, line] of lines.entries()) {
  if (line.trim().length === 0) {
    throw new Error(`entry line ${i + 1} is empty`);
  }
}
// Each line must carry its role label so the judge can see all four
// parts are present: Name, Hook, Core loop, Why replay.
const EXPECTED_LABELS = ["Name:", "Hook:", "Core loop:", "Why replay:"];
for (const [i, label] of EXPECTED_LABELS.entries()) {
  if (!lines[i].startsWith(label)) {
    throw new Error(
      `entry line ${i + 1} must start with "${label}", got: ${lines[i].slice(0, 40)}`,
    );
  }
}
if (chars > MAX_CHARS) {
  throw new Error(
    `entry is ${chars} code points, over the ${MAX_CHARS}-char limit`,
  );
}
if (words > MAX_WORDS) {
  throw new Error(
    `entry is ${words} words, over the ${MAX_WORDS}-word limit`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

// Read-back verification: the file must contain exactly the pitch,
// byte for byte, still four lines within the limits.
const back = readFileSync("/output/entry.txt", "utf8");
if (back !== ENTRY) {
  throw new Error(
    "read-back mismatch: /output/entry.txt does not equal the entry",
  );
}
if (charCount(back) !== chars || wordCount(back) !== words) {
  throw new Error("read-back counts do not match the entry counts");
}
if (back.split("\n").length !== 4) {
  throw new Error("read-back shows an entry that is not four lines");
}
console.log(
  `Verified read-back: ${chars} chars, ${words} words, 4 lines, exact match`,
);
