// One-Shot TypeScript Prompt Formula v3.
// Prints the reusable prompt formula to /output/entry.txt, byte-identical
// on every run: one string constant, no clock, no randomness, no network.
// v3 vs v2: the Variants line is removed and a stop contract is added to
// the verification loop — stop after 3 failed fix rounds and report the
// blocker, what was tried, and the exact failing output.
import { mkdirSync, writeFileSync } from "node:fs";

const FORMULA =
  "You are a staff TypeScript engineer. Build {{APP}} — {{FEATURES}} — on " +
  "{{STACK}}, in one pass, no follow-ups. Non-negotiable: strict mode; never " +
  "any, unknown casts, @ts-ignore, or non-null assertions; every function " +
  "declares its input and output types; every failure returns a typed Result " +
  "or a named error, never a silent undefined. Tests first with Vitest: " +
  "happy path, edge case, and failure case per feature. Then small pure " +
  "functions, one job each, no duplicated logic. Ship only complete code: " +
  "no TODOs, no stubs, no placeholder logic. Verify before you call it " +
  "shipped: npm run build passes, tsc --noEmit is clean, eslint and " +
  "prettier are clean, every test is green. Paste each failing output, fix " +
  "the cause, re-run until all four gates pass — a red gate means not " +
  "shipped. Each fix re-runs the full gate set, not just the failing one. " +
  "Stop after 3 failed fix rounds: report the blocker, what was tried, " +
  "and the exact failing output. End with proof: test count, build log, lint log.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", FORMULA, "utf8");
console.log(`wrote /output/entry.txt (${FORMULA.length} chars)`);
