// Entry program for the make.fun bounty "Nine seconds before the deadline"
// (post-x-nine-seconds-before-the-20261129-0600). Node 22, standard library only.
//
// The entry itself is a post on X: a short video about the last ten seconds
// before a make.fun contest closes — entries landing, the scoreboard settling,
// the moment it locks — ending on make.fun's referral end card from the press
// pack with our referral code. All this program has to do is hand the house
// the post's address: it copies POST.json from the repository root into the
// output directory, where the gate reads it.
//
// Local run:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
// (out/POST.json is then byte for byte this directory's POST.json.)
import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
try {
  copyFileSync(join(botDir, 'POST.json'), join(outputDir, 'POST.json'));
} catch (err) {
  console.error(`could not copy POST.json out of ${botDir}: ${(err as Error).message}`);
  process.exit(1);
}
