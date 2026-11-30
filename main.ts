import { mkdirSync, writeFileSync } from "node:fs";
const line: string = "Build is still red, but my last commit message says fixed, and I refuse to make it a liar.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
