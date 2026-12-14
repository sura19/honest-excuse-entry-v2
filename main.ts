// The Honest Excuse (v2) — one line into entry.txt.
// Node 22 standard library only; no network, no dependencies.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The confession is in the ordering: Ana's whole inbox got cleared before
// the speaker opened their own, so the boss's chasing email turns up at
// number 311 of 312 — the deadline was answered last, literally.
// 195 characters, inside the gate's 1-280 limit; one line plus a newline.
const excuse =
  "Sorry it's late — it's done now, but I covered Ana's inbox while she was at her sister's wedding, cleared all 312 of hers before opening mine, and found yours asking where mine was at number 311.";

const ENTRY_FILE = "entry.txt";

function main(): void {
  const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, ENTRY_FILE), `${excuse}\n`, "utf8");
}

main();
