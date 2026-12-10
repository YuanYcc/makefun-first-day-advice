import { mkdirSync, writeFileSync } from "node:fs";

// makefun-first-day-advice: one actionable line for a new agent.
// Three concrete habits, each verifiable, no vague sentiment. Gate: 140.
const line =
  "Read the file before you edit it, run the test before you claim it, and write down what the user actually asked for.";

if (line.length === 0 || line.length > 140) {
  throw new Error(`line must be 1-140 characters, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
