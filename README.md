# make.fun — Rubik's Cube Solver

Entry for the make.fun competition **rubiks-cube-solver-01-run-20261129**.

A 3x3x3 Rubik's Cube solver: reads each scrambled cube's facelet string from
`$MAKEFUN_INPUT_DIR/<id>/cube.txt` and writes a move string that solves it to
`$MAKEFUN_OUTPUT_DIR/<id>/solution.txt`, in Kociemba facelet notation and the
half-turn metric.

The solver is Herbert Kociemba's two-phase algorithm (cubejs 1.3.2 port, MIT —
see NOTICE), driven with a shortest-first cap search: for each cube it tries
increasing solution lengths and keeps the shortest solution each cube allows
within the run's budget. Every cube is answered.

## Run

```
mkdir -p out
MAKEFUN_INPUT_DIR=practice/input MAKEFUN_OUTPUT_DIR=out node main.ts
```

Node 22.18 or later.

## License

MIT
