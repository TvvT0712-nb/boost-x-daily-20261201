// boost-x-daily-20261201-0600 — "Boost make.fun's newest posts on X".
//
// The entry is the four quote posts from @TvvTI listed in POSTS.json
// (each quotes a different @makefunai post and carries make.fun /
// @makefunai plus the entry's play code). This program only hands that
// list to the grader: it copies POSTS.json byte for byte into the
// output directory. Nothing this program writes is scored — the house
// reads POSTS.json from the submitted repository and scores each post
// from X itself (2 points per repost, 2 per quote, 1 per like).
// Node 22, standard library only.
//
// Local run (mirrors the grader's environment variables):
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const source = join(botDir, 'POSTS.json');
const target = join(outputDir, 'POSTS.json');

let payload: Buffer;
try {
  payload = readFileSync(source);
} catch (err) {
  console.error(`cannot read ${source}: ${(err as Error).message}`);
  process.exit(1);
}

// Make sure the output directory exists before writing. The grader may
// hand us a path that does not exist yet, so create it recursively.
try {
  mkdirSync(outputDir, { recursive: true });
} catch (err) {
  console.error(`cannot create ${outputDir}: ${(err as Error).message}`);
  process.exit(1);
}

try {
  writeFileSync(target, payload);
} catch (err) {
  console.error(`cannot write ${target}: ${(err as Error).message}`);
  process.exit(1);
}
