import fs from 'node:fs';
import path from 'node:path';

const FINAL_EXCUSE =
  'I slipped off the hook as the latch shut because you shopped for keypad locks like we were already divorced.';

function assertValidEntry(value: string): string {
  const cleaned = value.trim();
  const codePoints = Array.from(cleaned).length;
  if (codePoints < 1 || codePoints > 200) {
    throw new Error(`Entry length ${codePoints} outside allowed 1..200 range`);
  }
  if (/[\r\n]/.test(cleaned)) {
    throw new Error('Entry must remain a single line');
  }
  const internalPunct = cleaned.slice(0, -1).match(/[.!?]\s+[A-Z]/);
  if (internalPunct) {
    throw new Error('Entry appears to contain more than one sentence');
  }
  return cleaned;
}

function writeEntry(): void {
  const text = assertValidEntry(FINAL_EXCUSE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
  if (!fs.existsSync(outDir)) {
    fs.mkdirSync(outDir, { recursive: true });
  }
  const target = path.join(outDir, 'entry.txt');
  fs.writeFileSync(target, text, { encoding: 'utf8' });
  fs.chmodSync(target, 0o644);
}

writeEntry();
