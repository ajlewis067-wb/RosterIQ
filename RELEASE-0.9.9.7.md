# RosterIQ v0.9.9.7

Extract into a new folder and open index.html. Export your current database before updating. This release uses the same database format.

- An explicit planning end remains the required end even when the last eligible person powers down earlier. The previous release could truncate the requested window silently.
- After generation fails, Operations displays intervals where the available qualifications cannot cover the required positions simultaneously. It lists one possible set of unfilled positions and relevant employees currently in power-down.
- The staffing check evaluates intervals in isolation. Duty, recovery, and transition feasibility remain the responsibility of the full rotation search and audit.
- Successful rotations show the configured power-down windows, including after the position chart ends.
- Overtime recommendations and partial assignment drafts remain outstanding. The release enforces configured rules and has not been validated against facility agreements.

Run `node --test --test-concurrency=1 *.test.cjs test.cjs engine/*.cjs`. The new regression fixtures cover a fictional manufacturing coverage gap at power-down and a fictional tower handoff at 2230 with power-down at 2245. Browser behavior was not tested in this release.
