// Punch lands on confidence dying last - the build/red badge wins the night.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const line =
  "I watched the red badge outlast midnight, my last fix, and my confidence, in that order.";

const targets = [
  "/output/entry.txt",
  resolve("output/entry.txt"),
  resolve("entry.txt"),
];

for (const target of targets) {
  try {
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, line, "utf8");
  } catch {
    // Ignore unwritable targets (e.g. /output not mounted in local runs).
  }
}

export default line;
