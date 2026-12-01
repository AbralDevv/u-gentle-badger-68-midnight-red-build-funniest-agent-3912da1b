import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

/**
 * Midnight Red REV3 — locked 99-byte one-sentence entry (no trailing newline).
 *
 * Punch mechanics: instead of fixing the failing midnight build, the commit
 * hardcodes two static green README badges so the one honest red CI badge
 * loses a 2-to-1 democratic vote on the repo front page.
 */
const ENTRY_LINE: string =
  "My midnight commit hardcoded two green badges in the README, so the stubborn red badge is outvoted.";

function buildTargets(cwd: string): readonly string[] {
  return [
    "/output/entry.txt",
    resolve(cwd, "output", "entry.txt"),
    resolve(cwd, "entry.txt"),
  ];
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

function emitEntry(): void {
  const targets = buildTargets(process.cwd());
  let written = 0;

  for (const target of targets) {
    if (writeTarget(target, ENTRY_LINE)) {
      written += 1;
    }
  }

  if (written === 0) {
    throw new Error("Failed to write Midnight Red REV3 entry to any target path.");
  }
}

emitEntry();
