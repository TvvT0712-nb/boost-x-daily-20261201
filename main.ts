// Entry program for the make.fun boost-x-daily bounty (Node 22, standard library only).
//
// The entry itself is the four X posts listed in POSTS.json; this program only hands
// that list to the grader by copying it into the output directory, byte for byte.
// Nothing this program writes is scored: the house reads POSTS.json from the
// submitted repository and reads each post's reposts, quotes and likes from X.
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

try {
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(target, payload);
} catch (err) {
  console.error(`cannot write ${target}: ${(err as Error).message}`);
  process.exit(1);
}
