# RosterIQ v0.9.9.5 development beta

## Install and try it

1. Export your current database from **Settings → Database & recovery** and keep the JSON alongside the previous ZIP.
2. Extract this ZIP to a separate folder and open `index.html` in Chrome. Opening from a different folder creates a separate workspace in the browser. For this beta, use a fictional roster or a fictional JSON backup.
3. In **Personnel**, check each developmental’s training positions and each instructor’s position authorizations. Set **Training first** in Settings and edit per-date goals under **Training → Daily Target Hours**.
4. In **Operations**, select the employees and shifts, then click **Generate rotation**. The output lists scheduled OJT, session counts, instructor continuity and shortfalls. The existing Cancel button stops the worker.

The ZIP contains the browser app and its source. It can open directly from disk. The hosted version still uses the same static files and service-worker cache. This development build is for fictional testing and supervisory review of the software.

## What changed

- The existing generation action now compares multiple full-day candidates with OJT planned inside the search. The previous behavior could skip the rapid OJT search after finding a single inserted session.
- The rapid search ranks complete combinations before keeping a bounded set of branches. Previously it discarded combinations based partly on enumeration order, which could hide OJT options for a position with many choices.
- The training search gives weight to per-date target shortfalls, repeat sessions, approaching shift ends and instructor continuity. Complete candidates favor serving more trainees, then repeat sessions, progress toward targets, training volume and continuity. Compatible late-stage repairs can add training when the resulting candidate improves the objective.
- Candidate audits check assignment coverage, qualifications, conflicts, duty and recovery, continuity, documentation and minimum lunches using the configured prototype rules. New integrated OJT candidates also require complete 60-minute-or-longer OJT blocks.
- Daily targets now display the number of distinct scheduled sessions. Targets remain soft goals and OJT can go beyond them.
- The embedded worker used for local files is built from the same app and worker sources used by the hosted version.

## Backup compatibility

The storage key remains `rosteriq-v6`. This release introduces no required database migration or new backup fields. The session count is calculated from rotation rows, including rotations saved by earlier versions. JSON import retains its existing replacement prompt and rolling snapshots. The worker compatibility test uses fictional legacy-shaped JSON with a saved daily target. The supplied personnel backup was excluded from development and testing.

## Verification

Run from the extracted app directory with Node.js.

```sh
node build-worker.cjs
node --test --test-concurrency=1 *.test.cjs test.cjs engine/*.cjs
```

All 13 Node test entries passed. The detailed output is in `TEST-RESULTS-0.9.9.5.txt`.

| End-to-end solver fixture | Staff | Wall time | Scheduled OJT |
| --- | ---: | ---: | --- |
| v0.9.9.4 evening baseline | 14 | 21.6 s | 60 minutes, 1 session |
| v0.9.9.5 evening rerun | 14 | 6.46 s | 330 minutes, 5 sessions |
| v0.9.9.5 alternating teams | 5 | 31 ms | 240 minutes, 4 sessions |
| v0.9.9.5 alternating teams, reversed input | 5 | 29 ms | 240 minutes, 4 sessions |

These are observed single-run timings in the test environment. The search uses time budgets, so the result and timing can vary across runs.

The evening fixture uses fictional shift equivalents, five morning relief employees and one closing relief employee. It assumes LC/GC and CD/CIC combined before 1330, four separate positions from 1330 to 2030, three closing positions through 2230 and no optional HC. Trainees have GC and CD certifications. The test independently reconstructs coverage, position qualifications, overlap, buffers, continuous duty, breaks, instructor continuity and OJT evaluation.

A Chromium smoke test is included at `tests/browser.py`. Run `CHROMIUM=/path/to/chromium python tests/browser.py` with Python Playwright and Chromium installed. It exercises the actual Generate Rotation button after backup import and refresh, and attempts offline hosted generation. The test environment lacked a runnable Chromium binary, so this smoke test could not execute here. Both worker scripts were exercised in Node.

## Remaining development

- Improve repeat OJT under tighter coverage. The evening benchmark gives one trainee one session, and none of the three reaches the three-hour goal.
- Add stronger global search and benchmark configurable time budgets. This release retains bounded JavaScript search to preserve the offline browser build. OR-Tools CP-SAT was considered for a separately packaged desktop solver. Deploying it would require bundling an offline runtime and integrating the live generation path. The current search can time out on feasible inputs.
- Add equal designated lunches, configurable objective weights, long-term fairness, and fuller recovery and activity policies. Preferred lunch remains best effort. Enforced lunch minimums come from the existing configuration.
- Add permanent employee identifiers, versioned migrations with import preview, prior-day carry-in, complete overnight and intershift rules, and wider live replanning with locked assignments.
- Extend configurable facility coverage and integrate multi-area scheduling into Operations. The existing universal and multi-area prototype tests exercise separate engine modules. Their timings are separate from end-to-end tower generation.
- Add a desktop distribution, broaden the acceptance matrices and run browser, mobile and deployment acceptance tests. Rule and operational approval remain a separate undertaking.
