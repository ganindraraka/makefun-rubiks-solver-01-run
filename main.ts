// rubiks-cube-solver-01 entry: two-phase with shortest-first iterative cap search.
// Runs the house two-phase algorithm (Kociemba, cubejs port) while searching for the
// shortest solution each cube allows within the harness's per-run budget. Every cube is
// answered (a long-but-valid solution beats an unanswered one); where a shorter cap solves,
// its shorter solution is kept.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { Cube, moveName } from './cube.mjs';
import { initTables, solve } from './twophase.mjs';

const I = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const O = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Per-cube search budget; the harness allows 60s wall for the whole set of 10.
const PER_CUBE_MS = Number(process.env.RUBIK_PER_CUBE_MS ?? 6500);
const NODES = Number(process.env.RUBIK_NODES ?? 6_000_000);

initTables();

const ids = readdirSync(I).sort();

for (const id of ids) {
  const cube = Cube.fromFacelets(readFileSync(join(I, id, 'cube.txt'), 'utf8').trim());
  if (cube === null) throw new Error(`${id}/cube.txt names no cube`);

  const t0 = Date.now();
  let best = null;

  // Shortest-first: the first cap that yields a solution is the shortest found in budget.
  for (let cap = 12; cap <= 24; cap++) {
    const { moves } = solve(cube, { maxLength: cap, nodes: NODES, first: false });
    if (moves) { best = moves; break; }
    if (Date.now() - t0 > PER_CUBE_MS) break;
  }
  // A cube the search above did not answer takes the fast first solution (always answered).
  if (best === null) {
    const { moves } = solve(cube, { maxLength: 22, nodes: Infinity, first: true });
    best = moves;
  }

  mkdirSync(join(O, id), { recursive: true });
  writeFileSync(join(O, id, 'solution.txt'), (best ?? []).map(moveName).join(' ') + '\n');
}
