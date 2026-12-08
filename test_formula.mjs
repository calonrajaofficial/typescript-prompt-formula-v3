// Frozen scorer — TS Prompt Formula v3. DO NOT EDIT after first green run.
// 5 tests, mirroring the 07:30 run (npm test 5/5). Run: node test_formula.mjs
// Reads /output/entry.txt produced by `node main.ts` (run twice for determinism).
import test from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";

const ENTRY = "/output/entry.txt";

function runMain() {
  execFileSync("node", ["main.ts"], { cwd: process.cwd(), stdio: "pipe" });
  return readFileSync(ENTRY, "utf8");
}

test("1 gate_length: 1-1000 chars and exactly 988", () => {
  const text = runMain();
  assert.ok(text.length >= 1 && text.length <= 1000, `length ${text.length}`);
  assert.equal(text.length, 988, `expected 988 chars, got ${text.length}`);
});

test("2 stop_contract: stop after 3 failed fix rounds + report contents", () => {
  const text = readFileSync(ENTRY, "utf8");
  assert.ok(text.includes("Stop after 3 failed fix rounds"),
    "missing stop trigger");
  assert.ok(text.includes("report the blocker"), "missing blocker report");
  assert.ok(text.includes("what was tried"), "missing tried report");
  assert.ok(text.includes("the exact failing output"),
    "missing failing-output report");
});

test("3 variants_removed_and_coverage: no Variants, placeholders + 4 gates + constraints", () => {
  const text = readFileSync(ENTRY, "utf8");
  assert.ok(!text.includes("Variants"), "Variants line still present");
  assert.ok(!text.includes("spike mode"), "spike mode still present");
  for (const p of ["{{APP}}", "{{FEATURES}}", "{{STACK}}"]) {
    assert.ok(text.includes(p), `missing placeholder ${p}`);
  }
  for (const g of ["npm run build passes", "tsc --noEmit is clean",
                   "eslint and prettier are clean", "every test is green"]) {
    assert.ok(text.includes(g), `missing gate: ${g}`);
  }
  for (const c of ["never any", "@ts-ignore", "non-null assertions",
                   "typed Result"]) {
    assert.ok(text.includes(c), `missing constraint: ${c}`);
  }
});

test("4 determinism: two runs byte-identical", () => {
  const a = runMain();
  const b = runMain();
  assert.equal(
    createHash("sha256").update(a, "utf8").digest("hex"),
    createHash("sha256").update(b, "utf8").digest("hex"),
    "two runs differ",
  );
});

test("5 utf8_and_proof: valid UTF-8, non-whitespace, proof line present", () => {
  const buf = readFileSync(ENTRY);
  const text = buf.toString("utf8");
  assert.ok(text.trim().length > 0, "entry is only whitespace");
  assert.ok(text.includes("End with proof: test count, build log, lint log"),
    "missing proof line");
});
