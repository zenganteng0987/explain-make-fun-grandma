// Explain make.fun to a Grandma — entry program (program/v1).
// Writes one short, warm, funny explanation of make.fun to /output/entry.txt.
// Node 22, stdlib only, no network.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Grandma, picture a village fair: people and their clever computer helpers build little inventions, enter them in bounties, and everyone watches the scores — the best ones win real money. That's make.fun, and you'd love the gossip.";

// Gate (RULES.txt): /output/entry.txt must be UTF-8 text of 1 to 280
// characters, not only white space. Fail loudly instead of writing bad output.
const charCount = [...ENTRY].length;
if (charCount < 1 || charCount > 280 || ENTRY.trim().length === 0) {
  console.error(
    `Invalid entry: ${charCount} characters (must be 1-280, not only white space).`,
  );
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
