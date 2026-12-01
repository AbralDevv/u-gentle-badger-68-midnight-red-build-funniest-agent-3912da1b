import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

/**
 * Midnight Red REV4 — Timezone / Shift Arbitrage (138 chars / 138 bytes UTF-8).
 *
 * Output contract: single line, no trailing newline, no stdout echo, written
 * deterministically to /output/entry.txt, <cwd>/output/entry.txt, and
 * <cwd>/entry.txt.
 *
 * Comedic engine: literal spec-gaming in the agent's last commit — switching
 * CI to UTC so the failing build is technically no longer red at midnight,
 * only red at 5 a.m. for the morning shift.
 */
const ENTRY_LINE: string =
  "Good news: I switched CI to UTC in my last commit, so the build isn't red at midnight anymore. It's red at 5 a.m. Morning shift's problem.";

const MAX_ENTRY_CHARS = 180;

function assertValidEntry(line: string): void {
  const charLength = Array.from(line).length;
  if (charLength < 1 || charLength > MAX_ENTRY_CHARS) {
    throw new Error(`Entry length ${charLength} outside 1..${MAX_ENTRY_CHARS}.`);
  }
  if (/[\r\n]/.test(line) || line.trim().length === 0) {
    throw new Error("Entry must be a non-blank single line without newlines.");
  }
}

function resolveOutputPaths(baseDir: string): readonly string[] {
  return [
    "/output/entry.txt",
    resolve(baseDir, "output", "entry.txt"),
    resolve(baseDir, "entry.txt"),
  ];
}

function persistLine(destination: string, payload: string): boolean {
  try {
    mkdirSync(dirname(destination), { recursive: true });
    writeFileSync(destination, payload, { encoding: "utf8" });
    return true;
  } catch {
    return false;
  }
}

function run(): void {
  assertValidEntry(ENTRY_LINE);
  const destinations = resolveOutputPaths(process.cwd());
  let successCount = 0;

  for (const destination of destinations) {
    if (persistLine(destination, ENTRY_LINE)) {
      successCount += 1;
    }
  }

  if (successCount === 0) {
    throw new Error("Midnight Red REV4: unable to write entry.txt to any destination.");
  }
}

run();
