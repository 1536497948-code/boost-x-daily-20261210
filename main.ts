// Boost make.fun's newest posts on X: this program copies POSTS.json
// from the repository root to /output/POSTS.json and exits 0.
// The entry itself is the four X posts listed in POSTS.json, each a
// direct reply from @1Ju8cR74YQl3Eo5 to a different @makefunai post,
// carrying make.fun and one of the account's play codes. Nothing this
// program writes is scored; the house reads POSTS.json from the
// repository and the posts themselves from X. It runs twice in the
// grader and must write the same bytes both times, so it does no
// network, no clock reads and no other file access.
import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'POSTS.json'), join(OUTPUT_DIR, 'POSTS.json'));
} catch (err) {
  console.error(`POSTS.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
