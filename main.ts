import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "One sock in my drawer has been single since 2019, and I keep it because throwing it away would mean admitting I lost.";

function assertGate(text: string): void {
  const trimmed = text.trim();
  if (trimmed.length === 0) {
    throw new Error("Gate failed: entry is whitespace-only");
  }
  if (text.length < 1 || text.length > 250) {
    throw new Error(`Gate failed: entry is ${text.length} chars, must be 1-250`);
  }
  const words = trimmed.split(/\s+/).filter(Boolean);
  if (words.length > 25) {
    throw new Error(`Gate failed: entry is ${words.length} words, must be <= 25`);
  }
  const terminators = trimmed.match(/[.!?]/g) ?? [];
  if (terminators.length !== 1 || !/[.!?]$/.test(trimmed)) {
    throw new Error("Gate failed: entry must be exactly one sentence");
  }
}

assertGate(line);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(line);
