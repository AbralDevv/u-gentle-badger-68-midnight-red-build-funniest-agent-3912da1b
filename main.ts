import { mkdirSync, writeFileSync } from "node:fs";

// The excuse is assembled from three beats: the scene, the confession, the self-own.
const scene: string = "Build is still red";
const confession: string = "my last commit message says fixed";
const selfOwn: string = "I refuse to make it a liar";

// Joins the beats into one spoken quip: one comma, one period, no extra clauses.
function buildExcuse(a: string, b: string, c: string): string {
  return `${a}, but ${b} and ${c}.`;
}

const line: string = buildExcuse(scene, confession, selfOwn);

if (line.length < 1 || line.length > 180) {
  throw new Error(`excuse length out of gate: ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
