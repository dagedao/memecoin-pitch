// ReplyAll — one-line memecoin pitch entry for make.fun.
// Writes one funny sentence pitching the invented memecoin ReplyAll
// to entry.txt under MAKEFUN_OUTPUT_DIR (default /output) and exits.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PITCH =
  "ReplyAll is the first cryptocurrency where every transaction is automatically emailed to everyone you have ever met, forever.";

// The gate needs 1–160 characters of UTF-8 text, exactly one sentence.
if (!PITCH || PITCH.length > 160 || PITCH.trim() !== PITCH) {
  throw new Error("pitch must be 1-160 characters, no surrounding whitespace");
}
if ((PITCH.match(/\./g) ?? []).length !== 1 || !PITCH.endsWith(".")) {
  throw new Error("pitch must be exactly one sentence");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), PITCH, "utf8");
