# RosterIQ v0.9.12 private beta candidate

Extract into a new folder and open index.html. Export the current workspace before updating. Storage and backup formats remain compatible.

- Home is the launch screen. Under Today, Home provides an overview and Rotation workspace opens the staffing and generation controls.
- Controllers have a hard 120-minute cumulative position-duty ceiling in this scheduling policy, including when an older closing setting specifies more. Existing lower limits still apply according to the configured profile.
- Supervisors use a 120-minute initial search. Setup → Facility rules provides an explicit supervisor-only extension and a separate numeric selection. The app tries it only when the first search does not return a complete rotation and reports any actual stretch over 120 minutes. The settings are software options for fictional evaluation and do not establish authorized duty limits.
- Legacy rotations with controller stretches over 120 minutes can fail the updated audit. Regenerate those rotations to apply the revised limit.

See TEST-RESULTS-0.9.12.txt for automated results. Navigation was smoke-tested using a simulated DOM. Real-browser and operational validation remain open.
