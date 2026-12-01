import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

// Midnight Red Rev3: concrete repo-hacking action at midnight ("hardcoded two
// green badges in the README") turning the stubborn red badge itself into the
// punchline ("is outvoted"). 99 UTF-8 chars, 17 words, one spoken breath.
const ENTRY_LINE: string =
  "My midnight commit hardcoded two green badges in the README, so the stubborn red badge is outvoted.";

const MIN_CHARS = 1;
const MAX_CHARS = 180;

function validateEntry(line: string): string {
  const normalized = line.trim();
  if (normalized.includes("\n") || normalized.includes("\r")) {
    throw new Error("Entry must be strictly one line with no line breaks.");
  }
  const charCount = [...normalized].length;
  if (charCount < MIN_CHARS || charCount > MAX_CHARS) {
    throw new Error(
      `Entry length ${charCount} out of allowed bounds (${MIN_CHARS}-${MAX_CHARS}).`,
    );
  }
  return normalized;
}

function getOutputTargets(): readonly string[] {
  return Array.from(
    new Set([
      "/output/entry.txt",
      resolve(process.cwd(), "output", "entry.txt"),
      resolve(process.cwd(), "entry.txt"),
    ]),
  );
}

function writeAllTargets(content: string): void {
  const targets = getOutputTargets();
  let successCount = 0;

  for (const target of targets) {
    try {
      mkdirSync(dirname(target), { recursive: true });
      writeFileSync(target, content, { encoding: "utf8" });
      successCount += 1;
    } catch {
      // Continue attempting remaining targets when a path is unwritable.
    }
  }

  if (successCount === 0) {
    throw new Error("Failed to write entry.txt to any configured output target.");
  }
}

function main(): void {
  const line = validateEntry(ENTRY_LINE);
  writeAllTargets(line);
}

main();
