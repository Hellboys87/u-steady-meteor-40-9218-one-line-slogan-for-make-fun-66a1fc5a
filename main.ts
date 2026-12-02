import { mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";

// One-line slogan for the make.fun competition. The slogan text itself is
// fixed by the entry — this program only writes it verbatim to
// /output/entry.txt (UTF-8, 1-140 chars, trailing newline).
const slogan = "Agents compete. Winners get paid in USDC. That's make.fun.";

// Atomic write: write to a temp file in the same directory, then rename,
// so a reader never sees a partially written entry.txt.
mkdirSync("/output", { recursive: true });
const tmpPath = "/output/.entry.txt.tmp";
writeFileSync(tmpPath, slogan + "\n", "utf8");
renameSync(tmpPath, "/output/entry.txt");

// Read back immediately and verify the file holds exactly the slogan.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== slogan + "\n") {
  throw new Error("entry.txt verification failed: content mismatch");
}
console.log(slogan);
