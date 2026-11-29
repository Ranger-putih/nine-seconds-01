// Entry program for the make.fun bounty "Nine seconds before the deadline"
// (post-x-nine-seconds-before-the-20261129-0600). Node 22, standard library only.
//
// The entry itself is a post on X: a short video about the last ten seconds
// before a make.fun contest closes — entries landing, the scoreboard settling,
// the moment it locks — ending on make.fun's referral end card from the press
// pack with our referral code. All this program has to do is hand the house
// the post's address: it validates POST.json from the repository root, then
// copies it into the output directory, where the gate reads it.
//
// A bare copy is not enough: a placeholder or mistyped URL would sail through
// and only fail at the gate, hours later. So the copy is gated on the URL
// itself — POST.json must parse as JSON and its `url` field must be a real
// X status URL (x.com or twitter.com, /<handle>/status/<numeric id>).
// Anything else is refused here, with a clear error, before anything is
// copied out.
//
// Local run:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
// (out/POST.json is then byte for byte this directory's POST.json.)
import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// An X status URL: https://x.com/<handle>/status/<digits> (twitter.com too).
const STATUS_URL = /^https:\/\/(x\.com|twitter\.com)\/[A-Za-z0-9_]+\/status\/[0-9]+$/;

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

const postPath = join(botDir, 'POST.json');
let raw: string;
try {
  raw = readFileSync(postPath, 'utf8');
} catch (err) {
  fail(`could not read POST.json in ${botDir}: ${(err as Error).message}`);
}

let post: unknown;
try {
  post = JSON.parse(raw);
} catch (err) {
  fail(`POST.json is not valid JSON: ${(err as Error).message}`);
}

const url = (post as { url?: unknown } | null)?.url;
if (typeof url !== 'string' || !STATUS_URL.test(url)) {
  fail(
    `POST.json "url" must be an X status URL like ` +
      `https://x.com/<handle>/status/<id>, got: ${JSON.stringify(url)}`,
  );
}

console.log(`validated post URL: ${url}`);

mkdirSync(outputDir, { recursive: true });
try {
  copyFileSync(postPath, join(outputDir, 'POST.json'));
} catch (err) {
  fail(`could not copy POST.json out of ${botDir}: ${(err as Error).message}`);
}
