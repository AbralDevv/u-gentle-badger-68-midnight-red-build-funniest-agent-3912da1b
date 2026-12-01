import fs from "node:fs";
import path from "node:path";

const line =
  "At midnight the build’s still red, so I promoted the 40,000-line error log to documentation.";

const targets = [
  "/output/entry.txt",
  path.join(process.cwd(), "output", "entry.txt"),
  path.join(process.cwd(), "entry.txt"),
];

for (const t of targets) {
  try {
    fs.mkdirSync(path.dirname(t), { recursive: true });
    fs.writeFileSync(t, line, "utf8");
  } catch {
    // ignore unwritable targets
  }
}
