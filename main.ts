// Grader contract:
// - The program writes one joke line to entry.txt.
// - Output path priority: MAKEFUN_OUTPUT_DIR, then OUTPUT_PATH, then argv[2],
//   then /output/entry.txt.
// - A directory target gets entry.txt joined onto it; a file target is used
//   directly.
// - Never write into the repo directory.

import { existsSync, mkdirSync, statSync, writeFileSync } from "node:fs";
import { dirname, isAbsolute, join, resolve } from "node:path";

function resolveOutPath(): string {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (outDir && outDir.length > 0) {
    const dir = isAbsolute(outDir) ? outDir : resolve(process.cwd(), outDir);
    return join(dir, "entry.txt");
  }

  const outPath = process.env.OUTPUT_PATH;
  if (outPath && outPath.length > 0) {
    return isAbsolute(outPath) ? outPath : resolve(process.cwd(), outPath);
  }

  const arg = process.argv[2];
  if (arg && arg.length > 0) {
    const p = isAbsolute(arg) ? arg : resolve(process.cwd(), arg);
    if (existsSync(p) && statSync(p).isDirectory()) {
      return join(p, "entry.txt");
    }
    return p;
  }

  return "/output/entry.txt";
}

const ENTRY =
  'At 3 a.m. my agent whispered "I found the bug" to itself, then closed the tab—it was the bounty page.';

const outPath = resolveOutPath();
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");
