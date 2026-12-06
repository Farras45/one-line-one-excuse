import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "We are delaying our biggest game again because the free demo outsold it 3-to-1, and finance has now made the demo our flagship title.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
