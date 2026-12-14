// Entry for make.fun's Boost bounty: copies POSTS.json (the four X post addresses)
// from the repository root to /output/POSTS.json and exits 0.
// Outside the grader, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand in for /bot and /output.
import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Validate the entry list before handing it over: 1-4 X post addresses.
const parsed = JSON.parse(readFileSync(join(BOT_DIR, 'POSTS.json'), 'utf8'));
const posts: unknown = parsed?.posts;
if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4 ||
    !posts.every((p) => typeof p === 'string' &&
      /^https:\/\/(x|twitter)\.com\/[^/]+\/status\/\d+$/.test(p))) {
  console.error('POSTS.json must list 1 to 4 X post addresses');
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'POSTS.json'), join(OUTPUT_DIR, 'POSTS.json'));
} catch (err) {
  console.error(`POSTS.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
