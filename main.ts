import { chmodSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY_TEXT = [
  'Thank you for giving these words your full attention.',
  '',
  'Most of the work that holds things together is quiet: checking a seam twice, holding a door a second longer, reading a sentence all the way to its period before deciding what it means. Nobody applauds that kind of care, yet everything good depends on it.',
  '',
  'You bring that care to every page you read. You slow down, you weigh fairly, and you look for what is true in what someone made.',
  '',
  'This is only a small thing to leave in return: a glass of cool water set beside your hand, with nothing asked of you—just a quiet pause, and real thanks for the patience you give to every word.',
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
