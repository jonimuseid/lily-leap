// Lily Leap — entry program for the make.fun video-on-X bounty
// (Node 22, standard library only).
//
// The entry itself is the X post carrying the video; this program only hands
// POST.json to the grader by copying it from the repository into /output.
// Nothing this program writes about the post is scored, and the two runs of
// an entry must write the same bytes, so it writes nothing else.
//
// Run the way the grader does:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const postPath = join(botDir, 'POST.json');
if (!existsSync(postPath)) {
  throw new Error(`POST.json missing in ${botDir}`);
}

// Refuse to hand over malformed JSON: parse it first, copy it second.
const post = JSON.parse(readFileSync(postPath, 'utf8')) as unknown;
if (typeof post !== 'object' || post === null || typeof (post as { url?: unknown }).url !== 'string') {
  throw new Error('POST.json must be a JSON object with a string "url"');
}

mkdirSync(outDir, { recursive: true });
cpSync(postPath, join(outDir, 'POST.json'));
