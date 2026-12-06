import { mkdirSync, writeFileSync } from "node:fs";

// The excuse is built from named parts so the setup, the twist, and the
// punch land in order — and each part can be tweaked without touching the
// others.
const SETUP =
  "We are delaying our biggest game again because the free demo outsold it 3-to-1,";
const TWIST = "and finance has now made the demo our flagship title.";

const LINE = `${SETUP} ${TWIST}`;

// The bounty wants exactly one line, kept short: one line, no newlines,
// 200 characters max. Fail loudly instead of writing a malformed entry.
if (LINE.includes("\n") || LINE.length > 200) {
  throw new Error(
    `Invalid entry: expected a single line of at most 200 chars, got ${LINE.length} chars.`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
