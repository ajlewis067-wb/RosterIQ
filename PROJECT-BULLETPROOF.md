# RosterIQ v0.9.21 Project Bulletproof

This beta builds on the verified v0.9.20 source. The v0.9.20 release is preserved.

## How the engine works

The existing schedule portfolio establishes coverage-first candidates and searches for checked training improvements. The new review layer uses exact maximum bipartite matching at each mandatory coverage interval. When the matching fails, it identifies the set of positions competing for the same qualified people and reports the minimum simultaneous staffing deficit for that interval. A failure of this necessary condition proves the posted roster cannot cover that interval under the configured position layout. A successful match does not establish whole-day feasibility.

The revised overtime pass tests shorter coordinated call-in combinations over separate shortage windows. Any displayed amended rotation has been checked across the requested planning window. It replaces an earlier verified recommendation only when it reduces the total hours. Options use hypothetical qualified staff and require confirmation of the real employee's eligibility, availability and rest. The search is bounded.

The review layer distinguishes validated full and partial grids, proven posted-staff shortages, incomplete search, invalid input, validation failure and internal error. A separate check rejects recovery labels that overlap blocked events. Existing independent assignment checks still cover the combined duty timeline, qualifications, mandatory recovery and instructor authorization.

Rapid tries a bounded coverage pass first and falls back to the existing scheduling portfolio if that pass cannot produce a complete grid. Balanced uses the existing portfolio. Deep tests a wider set of repair windows and an extra training candidate when a complete rotation already exists. All modes use the same mandatory validation rules.

## Install or move to GitHub

For local use, unzip the deployable build and open web/index.html. Export an existing workspace backup before switching builds. For static hosting, publish the contents of web/. The package contains no facility roster.

For GitHub, use the separate source ZIP. Extract it into the repository root so app.js and .github/workflows/rotation.yml are at that root. Commit the generated worker-local.js alongside app.js and worker.js. The workflow rebuilds the worker, detects stale embedded code, runs the application and facility tests, and compares matching certificates against an exhaustive oracle. The workflow is supplied in source form and was not run on a GitHub account from this session.

## Run checks locally

Use Node 22 from the extracted source root.

```sh
node build-worker.cjs
node --test --test-concurrency=3 *.test.cjs engine/*.test.cjs
node tests/coverage-oracle121.cjs 10000
node tests/compare121.cjs /path/to/v0.9.20/app.js app.js
```

The matching comparisons use distinct, seeded fictional qualification models at one interval. They are independent of the fictional end-to-end rotation fixtures. The full 1,000 day-scenario benchmark was skipped at the user's request. Prior audit inputs and reports remain available separately.

## Remaining work

- The solver does not prove whole-day optimality or infeasibility based on duty, recovery or meal combinations alone.
- A staffing lower bound for one interval does not prove the minimum overtime for a day. Coverage repair can require additional qualified staff even after simultaneous matching succeeds.
- The focused release did not establish facility-wide improvements in OJT hit rate, employee welfare, minimum-staffing completion or runtime.
- The project-wide suite of 10,000 full-day rotations, premium overtime cost, named call-in eligibility and cumulative intershift optimization remain open.
- The offline worker and its hosted equivalent were tested in Node. A browser smoke test is still needed.
