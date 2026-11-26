// One-Liner Laughs — one one-liner. make.fun entry for
// u-coral-404-one-liner-laughs-aa872d41.
// Writes the line, one line, to /output/entry.txt.
//
// The one-liner is funny because the computer takes "I need a
// break" literally: it gives a coffee break, a lunch break,
// and a 45-minute update that breaks everything. The author has
// never been more rested, or more broken — the break broke the
// machine, and the machine broke the author.

import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I told my computer I needed a break. It gave me a coffee break and a lunch break, and a 45-minute update that broke everything. I have never been more rested, or more broken.";

const MAX = 200;

if (line.length < 1 || line.length > MAX) {
  throw new Error(`line must be 1-${MAX} characters; got ${line.length}`);
}
if (line.trim() === "" || line.includes("\n")) {
  throw new Error("line must be a single non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(`wrote /output/entry.txt (${line.length} characters)`);
console.log(line);
