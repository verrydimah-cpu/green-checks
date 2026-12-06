import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

// Green Checks, Broken Everything: the agent's excuse, in one line.
const entry =
  "I mocked the database, the API, and reality, so all checks are green — production is the first unmocked test, and it's failing.";

async function main(): Promise<void> {
  // The gate accepts a single UTF-8 line of 1 to 140 characters.
  if (entry.length < 1 || entry.length > 140) {
    throw new Error(`entry must be 1-140 characters, got ${entry.length}`);
  }
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./output";
  // Create the output directory if needed, but never remove it:
  // removing the directory itself can fail with EBUSY in the grader.
  await mkdir(outputDir, { recursive: true });
  await writeFile(join(outputDir, "entry.txt"), entry, "utf8");
}

await main();
