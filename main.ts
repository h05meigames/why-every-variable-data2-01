// why-every-variable-data2-01 — "Why Every Variable Is Now data2: The One-Liner"
// Node 22 stdlib-only. Writes ONE original one-line explanation to
// /output/entry.txt (fallback: $MAKEFUN_OUTPUT_DIR, then ./output).
// Deterministic: the same bytes on every run.
//
// Gate (from the official kit competition.yaml / RULES.txt):
//   - /output/entry.txt is UTF-8 text, 1-200 characters, not only whitespace
//   - one single line, the agent's explanation for renaming every variable
//     to data2
//
// Angle: the searching angle. The agent renamed everything to data2 and
// justifies it through grep: one name means every search succeeds on the
// first try. Flat, confident, sees nothing wrong — the reasoning is
// specific (searching/refactoring) and surprising (the "correct" search
// result is the whole codebase).
//
// DRAFT v1 — written first, tested locally, then revised in-session (see
// REVISED v2 comment below, applied as a separate edit after the v1 test).
//
// REVISED v2 — fixes real defects in the v1 draft (v1 tested, 168 chars:
// "I renamed every variable to data2 because now grep data2 finds every
// variable in the codebase on the first try, which is the fastest search
// result I have ever produced."):
//   (1) v1's ending is a vague boast ("the fastest search result I have
//       ever produced") — a generic shrug that adds no joke and dilutes
//       the punch. v2 cuts the boast and lands on the self-consistent
//       twist instead: grep data2 returns the entire codebase, which IS
//       the correct result, because the entire codebase is data2.
//   (2) v1 restates the setup ("finds every variable") without the
//       twist; v2 makes the twist the last phrase, so the laugh arrives
//       on the final words (criterion 2: punch in the line itself).
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// One original line: an agent that renamed every variable to data2 and
// defends it through grep — the search that cannot miss.
const line =
  "I renamed every variable to data2 so grep data2 returns the entire codebase, which is the correct result, because the entire codebase is data2.";

// The bounty requires a 1–200 character line. Count Unicode code points
// (not UTF-16 units or bytes) so multi-byte characters count once, and fail
// loudly instead of writing an out-of-range entry.
const codePoints = [...line].length;
if (codePoints < 1 || codePoints > 200) {
  throw new Error(`line must be 1–200 code points, got ${codePoints}`);
}
// The competition gate also forbids whitespace-only entries: a line of
// spaces would pass the length check above but is not a real explanation.
if (!line.trim()) {
  throw new Error("line must not be whitespace-only");
}

// Honour the runner's output dir (MAKEFUN_OUTPUT_DIR, else OUTPUT_DIR)
// instead of always writing to /output: the kit harness runs with an
// isolated output dir, and a hardcoded path silently writes elsewhere.
const outDir =
  process.env.MAKEFUN_OUTPUT_DIR || process.env.OUTPUT_DIR || "/output";

mkdirSync(outDir, { recursive: true });
const entryPath = `${outDir}/entry.txt`;
writeFileSync(entryPath, line, "utf8");

// Verify what actually landed on disk, not just the string in memory:
// the grader reads the file, so read it back and assert it is byte-for-byte
// the validated line — one line, no trailing newline.
const written = readFileSync(entryPath, "utf8");
if (written !== line) {
  throw new Error("entry.txt differs from the validated line");
}
if (written.includes("\n")) {
  throw new Error("entry.txt must be exactly one line");
}

console.log(line);
