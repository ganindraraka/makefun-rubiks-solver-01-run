// rubiks-cube-solver-01 entry: Kociemba's two-phase search, shortest-first within a node budget.
//
// Deterministic by construction: every search is bounded by a node count, never by the wall
// clock or the environment, so two runs of the same set write byte-identical answers. The
// harness runs the entry twice and compares them; a clock cut would answer differently each
// time.
//
// Each cube takes two searches over the same state: one in the solver's natural move order,
// one with each move list reversed, so the second meets different phase-1 solutions first.
// The shorter of the two is kept. Phase 1 iterates its depth upward and phase 2 closes each
// phase-1 solution; `nodes` caps each search's own node count, so the run's work is bounded
// by work, not time. A cube both searches somehow leave unanswered takes a first-solution
// search in a wider budget: every instance is answered, because a long-but-valid solution
// beats an unanswered one.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { Cube, moveName } from './cube.mjs';
import { initTables, solve } from './twophase.mjs';

const I = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const O = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Node budgets, hard-coded (never the clock). Measured on the practice set: about 11 s for
// the ten cubes, both passes together, inside the harness's 60 s wall for the whole set.
const NODES = 10_000_000;
const MAX_LENGTH = 22;
const FALLBACK_NODES = 40_000_000;
const FALLBACK_LENGTH = 24;

initTables();

const ids = readdirSync(I).sort();

for (const id of ids) {
  const cube = Cube.fromFacelets(readFileSync(join(I, id, 'cube.txt'), 'utf8').trim());
  if (cube === null) throw new Error(`${id}/cube.txt names no cube`);

  let best = solve(cube, { maxLength: MAX_LENGTH, nodes: NODES, first: false }).moves;
  const other = solve(cube, { maxLength: MAX_LENGTH, nodes: NODES, first: false, reverse: true }).moves;
  if (other && (best === null || other.length < best.length)) best = other;

  // Still bounded by a node count, so the fallback keeps the run deterministic too.
  if (best === null) {
    best = solve(cube, { maxLength: FALLBACK_LENGTH, nodes: FALLBACK_NODES, first: true }).moves;
  }
  if (best === null) throw new Error(`${id}: no solution found within the node budget`);

  mkdirSync(join(O, id), { recursive: true });
  writeFileSync(join(O, id, 'solution.txt'), best.map(moveName).join(' ') + '\n');
}
