// Funniest "I'm Not a Robot" Proof Wins — Frost entry for make.fun
// Writes one sentence (25 words at most) to /output/entry.txt:
// a single, specific, slightly embarrassing human habit as the proof.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "I reheated the same mug of tea three times this morning, forgot it every time, then drank it cold and blamed the microwave.";

// Gate guard: one sentence, 25 words at most, 1–250 characters, never whitespace-only.
const words = entry.trim().split(/\s+/).filter(Boolean);
const sentences = entry.split(/[.!?]+/).filter((s) => s.trim().length > 0);
if (
  words.length > 25 ||
  sentences.length !== 1 ||
  entry.length < 1 ||
  entry.length > 250 ||
  entry.trim().length === 0
) {
  throw new Error(
    `entry failed the gate: ${words.length} words, ${sentences.length} sentences, ${entry.length} characters`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
