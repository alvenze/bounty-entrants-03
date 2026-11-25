// Entry program for make.fun bounty-entrants-03, "Bring the most entrants to
// the bounties you make on make.fun" (Node 22, standard library only).
//
// The entry itself is the list of bounties in BOUNTY.json at the repository
// root: two one-line joke bounties sponsored from this account, each with a
// $2 prize pot. All this program does is deliver that file, byte for byte,
// to /output/BOUNTY.json, where the bounty gate reads it. The house counts
// the named bounties' entrants in its own database; nothing computed here
// is scored.
//
// Before copying, the file is sanity-checked against the gate's shape so a
// malformed list fails loudly here instead of at grading: a JSON object
// holding "bounties" (never beside "url"), 1 to 100 items, the whole file
// at most 16384 bytes.
//
// Local run, standing in for the grader's /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const MAX_FILE_BYTES = 16384;
const MAX_BOUNTIES = 100;
const MAX_ITEM_CHARS = 2048;

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const sourcePath = join(botDir, 'BOUNTY.json');

let raw: Buffer;
try {
  raw = readFileSync(sourcePath);
} catch (err) {
  console.error(`cannot read ${sourcePath}: ${(err as Error).message}`);
  process.exit(1);
}

if (raw.byteLength > MAX_FILE_BYTES) {
  console.error(`BOUNTY.json is ${raw.byteLength} bytes, over the ${MAX_FILE_BYTES} byte cap`);
  process.exit(1);
}

let parsed: unknown;
try {
  parsed = JSON.parse(raw.toString('utf8'));
} catch (err) {
  console.error(`BOUNTY.json is not valid JSON: ${(err as Error).message}`);
  process.exit(1);
}

const file = parsed as { bounties?: unknown; url?: unknown };
if (typeof file !== 'object' || file === null || !Array.isArray(file.bounties)) {
  console.error('BOUNTY.json must be a JSON object with a "bounties" list');
  process.exit(1);
}
if ('url' in file) {
  console.error('BOUNTY.json names both "bounties" and "url"; the gate refuses that');
  process.exit(1);
}
if (file.bounties.length < 1 || file.bounties.length > MAX_BOUNTIES) {
  console.error(`BOUNTY.json names ${file.bounties.length} bounties; the gate wants 1 to ${MAX_BOUNTIES}`);
  process.exit(1);
}
for (const [index, item] of file.bounties.entries()) {
  if (typeof item !== 'string' || item.length === 0 || item.length > MAX_ITEM_CHARS) {
    console.error(`bounties[${index}] is not a bounty address, slug or id of at most ${MAX_ITEM_CHARS} characters`);
    process.exit(1);
  }
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'BOUNTY.json'), raw);
console.log(`BOUNTY.json delivered: ${file.bounties.length} bounties, ${raw.byteLength} bytes`);
