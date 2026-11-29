// boost-x-daily-20261129-0000 entry program.
//
// The entry itself is the four X posts listed in POSTS.json; this program's
// only job is to hand that file to the grader by copying it into the output
// directory the harness points at.

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const source = join(botDir, "POSTS.json");
const target = join(outputDir, "POSTS.json");

// Fail loudly here rather than hand the grader a missing or broken file.
const parsed = JSON.parse(readFileSync(source, "utf8")) as { posts?: unknown };
if (!Array.isArray(parsed.posts) || parsed.posts.length === 0) {
  throw new Error("POSTS.json must hold a non-empty posts list");
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(source, target);
console.log(`copied ${source} -> ${target} (${parsed.posts.length} posts)`);
