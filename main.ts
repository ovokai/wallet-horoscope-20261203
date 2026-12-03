// Wallet Horoscopes for Next Week — make.fun entry.
// One line, at most 20 words: next week's horoscope for a crypto wallet.
// The line is fixed text; the program's job is to emit it exactly,
// guarded so it can never violate the competition's limits
// (<=20 words, 1..140 UTF-8 characters) and so the sandbox run
// is byte-for-byte deterministic.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const HOROSCOPE =
  "Jupiter enters your eighth house: the coin you bought as a joke " +
  "will outperform your entire 'serious' portfolio.";

function wordCount(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

function validate(text: string): void {
  const words = wordCount(text);
  if (words > 20) {
    throw new Error(`horoscope is ${words} words, over the 20-word limit`);
  }
  const chars = [...text].length;
  if (chars < 1 || chars > 140) {
    throw new Error(`horoscope is ${chars} characters, outside 1..140`);
  }
  if (!text.trim()) {
    throw new Error("horoscope is blank");
  }
  // The competition asks for one line: no embedded line breaks.
  if (/[\r\n]/.test(text)) {
    throw new Error("horoscope must be a single line");
  }
}

function main(): void {
  validate(HOROSCOPE);
  // The grading sandbox sets MAKEFUN_OUTPUT_DIR; locally we fall back
  // to a plain out/ directory next to this file. Never delete the
  // output directory itself — it may be a mount point in the sandbox.
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(process.cwd(), "out");
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, HOROSCOPE + "\n", "utf8");
  // Outputs copied out of a read-only repo can inherit read-only bits;
  // make sure the artifact stays writable.
  chmodSync(target, 0o644);
  console.log(
    `wrote entry.txt: ${wordCount(HOROSCOPE)} words, ` +
      `${[...HOROSCOPE].length} chars`,
  );
}

main();
