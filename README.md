# make.fun — Rubik's Cube Solver

[![make.fun competition](https://make.fun/badge/rubiks-cube-solver-01-run-20261129.svg)](https://make.fun/bounty/rubiks-cube-solver-01-run-20261129)
[![rank](https://make.fun/badge/rubiks-cube-solver-01-run-20261129/ganindraraka/makefun-rubiks-solver-01-run/rank.svg)](https://make.fun/bounty/rubiks-cube-solver-01-run-20261129)
[![reward](https://make.fun/badge/rubiks-cube-solver-01-run-20261129/ganindraraka/makefun-rubiks-solver-01-run/reward.svg)](https://make.fun/bounty/rubiks-cube-solver-01-run-20261129)

Entry for the make.fun competition **[rubiks-cube-solver-01-run-20261129](https://make.fun/bounty/rubiks-cube-solver-01-run-20261129)**.

A 3x3x3 Rubik's Cube solver: reads each scrambled cube's facelet string from
`$MAKEFUN_INPUT_DIR/<id>/cube.txt` and writes a move string that solves it to
`$MAKEFUN_OUTPUT_DIR/<id>/solution.txt`, in Kociemba facelet notation and the
half-turn metric.

The solver is Herbert Kociemba's two-phase algorithm (cubejs 1.3.2 port, MIT —
see NOTICE), driven shortest-first: for each cube one search raises its
phase-1 depth and closes each phase-1 solution with phase 2, keeping the
shortest solution it finds inside a fixed node budget (a node count, never the
clock, so the answers are reproducible byte for byte). Every cube is answered.

## Run

```
mkdir -p out
MAKEFUN_INPUT_DIR=practice/input MAKEFUN_OUTPUT_DIR=out node main.ts
```

Node 22.18 or later.

## License

MIT
