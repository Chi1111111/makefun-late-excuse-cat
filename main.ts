// One Line: The Funniest Excuse for Being Late — entry program.
// It writes the submitted one-liner to entry.txt inside
// MAKEFUN_OUTPUT_DIR (the grader mounts the repo read-only),
// then reads it back and checks the one-line limit.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const submittedLine =
  "Sorry I'm late — my cat sat on my car keys, judged my outfit, and only released the hostages after breakfast.";

const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDirectory, { recursive: true });
const entryPath = join(outputDirectory, "entry.txt");
writeFileSync(entryPath, submittedLine);

const writtenBack = readFileSync(entryPath, "utf8");
if (writtenBack !== submittedLine) {
  throw new Error("entry.txt did not read back as the submitted line");
}
if (submittedLine.includes("\n") || submittedLine.length > 200) {
  throw new Error("the entry must be one line of at most 200 characters");
}
console.log(`Cat-hostage late excuse ready (${submittedLine.length} characters):`);
console.log(submittedLine);
