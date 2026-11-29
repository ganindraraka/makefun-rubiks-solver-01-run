// rubiks-cube-solver-01 entry: Kociemba's two-phase search, shortest-first within a node budget.
//
// Deterministic by construction: every search is bounded by a node count, never by the wall
// clock or the environment, so two runs of the same set write byte-identical answers. The
// harness runs the entry twice and compares them; a clock cut would answer differently each
// time.
//
// Each cube takes one search: phase 1 iterates its depth upward and phase 2 closes each
// phase-1 solution, keeping the shortest solution found. `nodes` caps the search's own node
// count, so the run's work is bounded by work, not time. A cube that a capped search somehow
// leaves unanswered takes a first-solution search in a wider budget: every instance is
// answered, because a long-but-valid solution beats an unanswered one.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { Cube, moveName } from './cube.mjs';
import { initTables, solve } from './twophase.mjs';

const I = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const O = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Node budgets, hard-coded (never the clock). Measured on the practice set: about 11 s for
// the ten cubes at NODES, inside the harness's 60 s wall for the whole set with margin.
const NODES = 20_000_000;
const MAX_LENGTH = 22;
const FALLBACK_NODES = 40_000_000;
const FALLBACK_LENGTH = 24;

initTables();

const ids = readdirSync(I).sort();

for (const id of ids) {
  const cube = Cube.fromFacelets(readFileSync(join(I, id, 'cube.txt'), 'utf8').trim());
  if (cube === null) throw new Error(`${id}/cube.txt names no cube`);

  let { moves } = solve(cube, { maxLength: MAX_LENGTH, nodes: NODES, first: false });

  // Still bounded by a node count, so the fallback keeps the run deterministic too.
  if (!moves) {
    ({ moves } = solve(cube, { maxLength: FALLBACK_LENGTH, nodes: FALLBACK_NODES, first: true }));
  }
  if (!moves) throw new Error(`${id}: no solution found within the node budget`);

  mkdirSync(join(O, id), { recursive: true });
  writeFileSync(join(O, id, 'solution.txt'), moves.map(moveName).join(' ') + '\n');
}
