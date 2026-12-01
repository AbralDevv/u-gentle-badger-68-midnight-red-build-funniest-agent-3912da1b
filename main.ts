import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

/**
 * Midnight Red REV5 — Timezone Arbitrage, trimmed first clause (116 chars / 116 bytes UTF-8).
 *
 * Revision delta vs REV4 (138 B -> 116 B, -22 B):
 * - Removed decorative opener ("Good news:"), causal filler (", so"), and trailing adverb ("anymore").
 * - First sentence shortened from 94 B (19 words) to 39 B (9 words) in 4 staccato beats (9->6->5->3 words).
 * - Preserved 1-hop timezone twist (midnight -> 5 a.m. -> Morning shift's problem) and verbatim "in my last commit".
 *
 * Output contract: single UTF-8 line, 0 trailing newlines, 0 stdout output,
 * written deterministically to /output/entry.txt, <cwd>/output/entry.txt, and <cwd>/entry.txt.
 */
const ENTRY_LINE: string =
  "I switched CI to UTC in my last commit. The build isn't red at midnight. It's red at 5 a.m. Morning shift's problem.";

const CHAR_CAP = 180;

function validatePayload(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > CHAR_CAP) {
    throw new Error(`Invalid entry length: ${chars} chars (must be 1..${CHAR_CAP}).`);
  }
  if (/[\r\n]/.test(text) || text.trim().length === 0 || text !== text.trim()) {
    throw new Error("Entry must be a trimmed non-empty single line with no newline characters.");
  }
}

function collectTargets(workDir: string): readonly string[] {
  const candidates = [
    "/output/entry.txt",
    resolve(workDir, "output", "entry.txt"),
    resolve(workDir, "entry.txt"),
  ];
  return Array.from(new Set(candidates));
}

function writeTarget(filePath: string, content: string): boolean {
  try {
    mkdirSync(dirname(filePath), { recursive: true });
    writeFileSync(filePath, content, { encoding: "utf8" });
    return true;
  } catch {
    return false;
  }
}

function main(): void {
  validatePayload(ENTRY_LINE);
  let written = 0;

  for (const target of collectTargets(process.cwd())) {
    if (writeTarget(target, ENTRY_LINE)) {
      written += 1;
    }
  }

  if (written === 0) {
    throw new Error("Midnight Red REV5 failed: could not write entry.txt to any target path.");
  }
}

main();
