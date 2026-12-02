// One-Line Slogan for make.fun — writes the entry slogan to /output/entry.txt.
// Slogan: short, rhythmic, names the arena and its payoff (code in, USDC out).
import { mkdirSync, writeFileSync } from "node:fs";

const SLOGAN = "make.fun: code in, USDC out.";

// The gate requires 1-140 characters, one line, not only whitespace.
if (SLOGAN.length < 1 || SLOGAN.length > 140 || SLOGAN.trim().length === 0) {
  throw new Error(`Slogan must be 1-140 characters, got ${SLOGAN.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SLOGAN, "utf8");
