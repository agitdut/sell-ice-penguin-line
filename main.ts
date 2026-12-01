// Sell Ice to a Penguin in One Line — entry program.
//
// Writes exactly one pitch line to /output/entry.txt (or to the
// directory given by MAKEFUN_OUTPUT_DIR, defaulting to ./output
// for local runs). Deterministic: no clock, no randomness, no
// network, no environment-dependent output. The line is a fixed
// string literal, so every run produces byte-identical output.
import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const LINE =
  "Your ex said you'd never amount to anything. This cube says otherwise — limited edition, hand-carved, and it melts for no one. Buy it, and let the whole beach watch you glow up.";

function main(): void {
  const outDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
}

main();
