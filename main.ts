import { chmodSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY_TEXT = [
  'Before the next page asks for your mind, rest here a moment.',
  '',
  'All day, words arrive wanting something from you—to be chosen, to be proved, to be right. This one asks for nothing.',
  '',
  'A warm cup set down without a word, because someone saw how long the lamp had stayed on. That is all this is.',
  '',
  'You do not have to hurry past the comma. Nobody is knocking at the door. Thank you for the steady, uncounted care you bring to every line—for looking twice when once would pass, and for listening even to what is small.',
].join('\n');

const codePointCount = [...ENTRY_TEXT].length;
if (codePointCount < 1 || codePointCount > 1000 || !ENTRY_TEXT.trim()) {
  throw new Error(`Invalid entry text length: ${codePointCount}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const outPath = process.env.MAKEFUN_OUTPUT_PATH || join(outDir, 'entry.txt');

if (!existsSync(outDir)) {
  mkdirSync(outDir, { recursive: true, mode: 0o755 });
}

writeFileSync(outPath, ENTRY_TEXT, { encoding: 'utf8', mode: 0o644 });
chmodSync(outPath, 0o644);
