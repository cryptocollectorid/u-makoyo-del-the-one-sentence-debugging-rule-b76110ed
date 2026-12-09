// The One-Sentence Debugging Rule — make.fun entry.
// Writes one fixed debugging rule (a single sentence, under 200
// characters) to $MAKEFUN_OUTPUT_DIR/entry.txt, falling back to
// /output/entry.txt when the variable is unset. The text is a
// constant in this file: deterministic, no network, no randomness.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RULE =
  "If a function reports success but nothing changed, do not trust the return value — read back the row, file, or message it was supposed to write and prove the side effect happened.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), RULE, "utf8");
