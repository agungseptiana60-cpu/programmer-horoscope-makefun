// Entry program for the make.fun bounty
// "Funniest One-Line Programmer Horoscope"
// (u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7).
//
// The entry is a single horoscope line, at most 159 characters, for a
// programmer. It has to read like a real star-sign forecast until the
// last few words, then land a joke from real developer life. My angle
// is the Friday deploy: the stars promise it will be flawless, while
// the on-call pager — the one object that actually knows what Fridays
// do to deploys — has already read the forecast and is laughing.
//
// All this program has to do is write that one line to entry.txt in the
// output directory the grader points at, and fail loudly if the line
// ever stops fitting the gate (empty, or over 159 characters).
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for the output mount:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Revised horoscope: the first draft, Mercury in the pull request,
// was a little polite — the reviewer doubts the code, but nothing
// bad actually happens. The Friday deploy version is sharper: the
// stars promise a flawless deploy, and the on-call pager, which
// already knows better, has read the horoscope and is laughing at
// it. Same horoscope voice, same second-person forecast, but the
// turn lands harder and the pager is a fresher punchline than a
// standup question.
const horoscope =
  "Aries: This week the stars align for a flawless Friday deploy — your on-call pager has already read your horoscope and is laughing.";

if (horoscope.length === 0 || horoscope.length > 159) {
  console.error(`Horoscope must be 1-159 characters, got ${horoscope.length}.`);
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), horoscope, "utf8");
console.log(`Wrote entry.txt (${horoscope.length} characters).`);
