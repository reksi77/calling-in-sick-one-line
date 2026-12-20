// One-line excuse for calling in sick to work.
// The joke works in two beats: a timestamped symptom you can hear
// (waking at 5:47 sounding like a haunted accordion), then the
// workplace consequence — HR has already banned exactly that,
// after an incident nobody is going to explain.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const excuse =
  "Calling in sick: I woke at 5:47 sounding like a haunted accordion, and HR banned haunted accordions after the incident last quarter.";

// Gate self-check before writing: the scorer wants UTF-8 text of
// 1–160 characters on a single line. Count code points, not bytes,
// so a future edit with an accented character still measures right.
const charCount = [...excuse].length;
if (charCount < 1 || charCount > 160) {
  throw new Error(`excuse is ${charCount} characters; gate allows 1-160`);
}
if (/[\r\n]/.test(excuse) || excuse.trim().length === 0) {
  throw new Error("excuse must be one non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");

// Read back and verify the bytes on disk are exactly the line above —
// no trailing newline snuck in, no encoding drift.
const onDisk = readFileSync("/output/entry.txt");
if (!onDisk.equals(Buffer.from(excuse, "utf8"))) {
  throw new Error("entry.txt on disk does not match the excuse");
}

console.log(excuse);
console.log(`(${charCount} characters, ${onDisk.length} bytes, one line)`);
