# RosterIQ v0.9.11 private beta candidate

## Start here

Extract into a new folder and open index.html. Export an existing workspace before upgrading. The workspace storage key and backup format are unchanged.

Open **Setup → Backup & recovery** and import beta-ojt-slide.json into a separate fictional workspace. Return to **Today** and generate. Expected result: the developmental works GC from 0700 to 0745, slides directly to LC OJT until 0830, and comes off after 90 total minutes. The instructor has protected debrief time and relief covers LC. Restore your prior workspace from its export when finished.

## Changes

- Today opens to the rotation workspace. The primary areas are Today, People, Schedule, Reports, and Setup. Training is under People. Position configuration and backups are under Setup. Secondary links only show within their area.
- Staffing and generation precede closing rules and additional-shift controls. The latter are expandable.
- The worker considers a direct 45-minute or longer OJT slide from a certified position where duty and relief allow. The trainee and instructor can work at most 90 consecutive minutes for this slide. The instructor must be authorized and start the session from off position. Ordinary standalone OJT still requires at least 60 minutes. Candidates with and without slides compete.
- Duration and cumulative duty have separate candidate checks. Existing coverage, availability, authorization, recovery and protected debrief checks still apply. A partial rotation still displays vacancies for review.

## Private beta checks

1. Import the fictional fixture and confirm the 45-minute slide.
2. Generate a shortage case and confirm the uncovered time is visible.
3. Export and restore. Try canceling a restore and verify the old workspace remains.
4. Print the result and check that times, positions and vacancy labels remain readable.
5. On a phone, open each of the five areas and check table scrolling and touch targets. For a hosted test, load while online, disconnect, then reopen and try generation.
6. Record device, browser, version, exact steps, result, and a fictional reproduction for issues. Use a fictional roster only.

Automated tests and a DOM-stub navigation smoke test accompany the release. Real-browser, mobile, offline refresh, and print verification remain open because the Chromium executable was unavailable. Store review and operational authorization are outside this private beta candidate.
