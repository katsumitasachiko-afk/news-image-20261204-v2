// news-image-20261204 — program entrypoint (harness program/v1).
// Runs on Node 22 with no dependencies and no network access.
// Copies the world-news infographic from assets/ to the grader's output
// directory, or to screenshots/ next to this script for local runs.

import { chmodSync, copyFileSync, existsSync, mkdirSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

// Resolve bundled assets beside this script even when the grader runs from /.
const SCRIPT_DIR = dirname(fileURLToPath(import.meta.url));
const IMAGE = 'world-news-4-dec-2026.png';
const SOURCE = join(SCRIPT_DIR, 'assets', IMAGE);
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR || join(SCRIPT_DIR, 'screenshots');
const OUTPUT = join(OUT_DIR, IMAGE);

if (!existsSync(SOURCE)) {
  process.stderr.write(`news-image: source image missing: ${SOURCE}\n`);
  process.exit(1);
}

mkdirSync(OUT_DIR, { recursive: true });
copyFileSync(SOURCE, OUTPUT);

// The copy must be byte-for-byte: refuse a short or partial write.
const sourceSize = statSync(SOURCE).size;
const { size } = statSync(OUTPUT);
if (size !== sourceSize) {
  process.stderr.write(`news-image: copy size mismatch: ${OUTPUT} is ${size} bytes, expected ${sourceSize}\n`);
  process.exit(1);
}
chmodSync(OUTPUT, 0o644);
console.log(`news-image: wrote ${OUTPUT} (${size} bytes)`);
