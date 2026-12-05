// Rapid BTC Call Sprint — make.fun entry (program/v1).
// Writes exactly one line: a single committed call on where the
// Bitcoin price goes next, after the drop below $46,000.
// The gate requires /output/entry.txt to be UTF-8 text of 1..160
// characters, not only white space, so the line itself is kept well
// under the cap (including its trailing newline).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// My call, written against the live market at 10:00 JST 05/12/2026:
// BTC $44,137, down 16.4% in 24h after falling below $46,000.
// Direction: up — a relief bounce, not a new leg down. Level: $47,000,
// about 6.5% above the flush low, a natural magnet after a forced
// sell-off. Timeframe: by Monday, tight enough to check. Signal: the
// flush wiped leveraged longs, so the selling was forced, not
// fundamental, and spot buyers are visibly defending $44,000 — the
// conditions for a snap-back, not a grind lower. The line is 113
// characters, 114 with its trailing newline, so it clears the
// 160-character gate with room to spare.
const CALL =
  "Bitcoin bounces back to $47,000 by Monday: the flush wiped leveraged longs and spot buyers are defending $44,000.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), CALL + "\n", "utf8");
