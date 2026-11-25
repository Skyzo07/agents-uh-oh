// The Agent's Uh-Oh — program/v1 (Node 22, no network).
//
// Writes the winning one-word entry to $MAKEFUN_OUTPUT_DIR/entry.txt.
// The word is the one an agent blurts when it has no idea what to do:
// the GPS-lost voice — a machine admitting it lost the plan and is
// recovering. Panel pick (combined mean 90.0/150) over the internal
// winner idk; see candidates.md and panel-results.json.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Winner word — panel pick: combined mean 90.0/150 (internal 135/150),
// see candidates.md and panel-results.json.
const WORD = "Recalculating";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

// Runtime gate guard: the sealed scorer requires UTF-8 text of 1 to 99
// characters, not only white space. Enforce it here before writing.
const chars = [...WORD];
if (chars.length < 1 || chars.length > 99) {
  throw new Error(`entry must be 1-99 characters, got ${chars.length}`);
}
if (!/\S/.test(WORD)) {
  throw new Error("entry must not be only whitespace");
}
if (/[\s]/.test(WORD)) {
  throw new Error("entry must be a single word (no whitespace)");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), WORD, "utf8");
