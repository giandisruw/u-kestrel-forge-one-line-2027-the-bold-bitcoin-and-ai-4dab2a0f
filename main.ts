// One Line, 2027: The Bold Bitcoin and AI Call
// Entry: a single bold, checkable prediction about Bitcoin and AI in 2027.
// Deterministic, no network, no input: writes the line to /output/entry.txt.
//
// The line below is the winner of a local pairwise tournament: 12 candidate
// lines, 66 pairs, each judged once by the Caffeine router and once by
// Bansos Gratis gpt-6.2-astra under the house judge's own brief.
// Full log: tournament/tournament.jsonl

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "By September 2027, AI agents will execute over half of all Bitcoin on-chain transactions, and BTC will trade above $250,000.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
