// One Line, One Whole Story — program/v1 entry.
// Writes one line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// Deterministic: no network, no Date.now(), no randomness, no timestamps
// or paths in the output. The line is a fixed string, chosen in-session
// from seven fresh candidates and judged pairwise against the judge-kit
// top-decile set (see CANDIDATES-v2.md in the bounty folder).
//
// The pick: a night guard whose whole job is the log. The turn is an
// action, not a feeling — he falsifies his own record — and the ending
// ("a stranger's plate instead") makes the earlier words mean more:
// duty sacrificed for his daughter, in one quiet act.
// Gate: 141 chars, inside the 1–240 window, not only whitespace.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "The night guard logged every car that left the lot, until his own daughter's car left at 3 a.m. and he wrote down a stranger's plate instead.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
