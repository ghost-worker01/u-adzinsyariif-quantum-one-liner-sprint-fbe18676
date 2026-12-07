// Quantum One-Liner Sprint — entry program.
//
// Writes exactly one line (at most 280 characters) to entry.txt in the
// output directory: a joke in the voice of a quantum computer, about
// superposition — it calculates every route at once.
//
// Run it from the repo root, with Node 22 or newer, as:
//
//   node main.ts
//
// or, outside the grader's container, with MAKEFUN_OUTPUT_DIR standing in
// for /output:
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// It needs no network and no dependency beyond the standard library. The
// run is deterministic: the same input always builds the same bytes, so a
// second run can be compared byte for byte with the first. The program
// only creates the output directory and writes inside it; it never
// removes, renames, or changes the permissions of the directory itself.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line is 167 bytes: first-person scene (512 routes at once) +
// escalation (every route hits the same traffic jam) + a flat kicker in
// the final clause (the fastest route is staying home). The kicker
// reframes everything before it and is never explained — the lufiaq
// champion formula from the top-3 winner analysis (6 Des 2026).
//
// Why these exact choices (design rationale, do not change the line):
// - 512 is 2^9, not a round number: a concrete, quantum-flavoured count
//   that reads as real parallelism (a superposition of 2^9 states) rather
//   than "many routes". Pola 1 of the champion analysis demands a specific
//   number, and a power of two is the one a quantum computer would say.
// - The escalation is the joke's engine: infinite parallel computing
//   collapses against one shared bottleneck. More compute does not help
//   when every branch of the multiverse hits the same traffic jam — the
//   quantum advantage is wasted on a perfectly ordinary problem.
// - The kicker "the one where you stayed home" is the whole joke: the
//   optimal route turns out not to be a route at all, so the supercomputer
//   "wins" by doing nothing. Delete the final clause and the line is just
//   a boast about counting routes; the kicker test (remove the last clause,
//   the joke must die) is what makes this line an entry instead of a setup.
const LINE =
  "I calculated all 512 routes to your house at once, and every one of them goes through the same traffic jam, so I picked the fastest one: the one where you stayed home.";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), LINE + "\n", "utf8");
