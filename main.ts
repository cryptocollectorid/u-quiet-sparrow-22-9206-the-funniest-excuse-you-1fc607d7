// SPDX-License-Identifier: MIT
// Entry for: The Funniest Excuse You Overslept With (cap: 120 characters)
//
// Writes exactly one original line to /output/entry.txt when that
// directory is usable, otherwise to ./output/entry.txt next to the
// working directory. No dependencies; Node 22 runs TypeScript natively.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const CAP = 120;

// The excuse itself. Kept as a single literal so the character budget
// can be audited at a glance and asserted before anything is written.
const LINE =
  "My alarm screamed, I hit snooze, then my dream promoted me — so obviously I stayed for the ceremony.";

function fail(message: string): never {
  console.error(`[entry] ERROR: ${message}`);
  process.exit(1);
}

function checkLine(line: string): void {
  if (line.length === 0) fail("line is empty");
  if (line.includes("\n") || line.includes("\r")) {
    fail("line must be a single line with no newline characters");
  }
  if (line !== line.trim()) fail("line has leading/trailing whitespace");
  if (/ {2,}/.test(line)) fail("line contains a double space");
  if (/TODO|Lorem|placeholder/i.test(line)) fail("line looks unfinished");
  // Count code points, not UTF-16 units, so the em dash counts as one.
  const count = [...line].length;
  if (count > CAP) fail(`line is ${count} chars, over the ${CAP} cap`);
  console.error(`[entry] line ok: ${count}/${CAP} characters`);
  console.error(`[entry] line: ${line}`);
}

function tryWrite(target: string, payload: string): boolean {
  try {
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, payload, "utf8");
    return true;
  } catch (err) {
    const reason = err instanceof Error ? err.message : String(err);
    console.error(`[entry] cannot write ${target}: ${reason}`);
    return false;
  }
}

function verify(target: string, expected: string): void {
  const back = readFileSync(target, "utf8");
  if (back !== expected) {
    fail(`read-back mismatch at ${target}: got ${JSON.stringify(back)}`);
  }
  const lines = back.replace(/\n$/, "").split("\n");
  if (lines.length !== 1) fail(`expected 1 line, found ${lines.length}`);
  console.error(`[entry] verified ${target}: 1 line, exact match`);
}

function main(): void {
  checkLine(LINE);
  const payload = `${LINE}\n`;
  const primary = "/output/entry.txt";
  const fallback = join(process.cwd(), "output", "entry.txt");

  const target = tryWrite(primary, payload) ? primary : fallback;
  if (target === fallback && !tryWrite(fallback, payload)) {
    fail("both /output/entry.txt and ./output/entry.txt are unwritable");
  }
  verify(target, payload);
  console.error(`[entry] done -> ${target}`);
}

main();
