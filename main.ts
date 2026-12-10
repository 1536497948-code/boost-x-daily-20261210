// Entry for the Boost make.fun's newest posts on X bounty.
// The four X posts themselves are the work: this script only hands
// their addresses to the grader, by copying POSTS.json into the
// output folder. The grader reads that copy, then reads the posts
// on X; nothing the script writes affects the score.
import * as fs from "node:fs";
import * as path from "node:path";

const sourceDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const fileName = "POSTS.json";

const sourcePath = path.join(sourceDir, fileName);
const outputPath = path.join(outputDir, fileName);

try {
  fs.mkdirSync(outputDir, { recursive: true });
  fs.copyFileSync(sourcePath, outputPath);
} catch (error) {
  const detail = error instanceof Error ? error.message : String(error);
  console.error(`Failed to copy ${sourcePath} to ${outputPath}: ${detail}`);
  process.exit(1);
}
