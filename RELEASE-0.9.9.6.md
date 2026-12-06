# RosterIQ v0.9.9.6

Extract into a new folder and open index.html. Export your existing database before updating. The storage key and JSON format remain compatible. The new policy setting is saved with the workspace and defaults to immediate debrief.

## Training workflow

- In **Training → Overview**, choose 15 minutes for the instructor immediately after each OJT session or the final 45 minutes of that instructor's shift.
- Shift-end paperwork is protected only for instructors with scheduled OJT. If an existing event overlaps it, that instructor is unavailable for OJT under the shift-end policy. The 45-minute block can extend beyond the position chart and is listed separately with its actual time.
- Both options schedule instructor work, with no overlap with position assignments or credit as a break. Neither mode automatically reserves a matching trainee block.
- Operations shows the current paperwork setting, with a shortcut to Training. The rotation shows a dedicated list of protected intervals.
- Supervisors cannot deliver standard OJT even when an older database still flags them as instructors. Position certification and monthly performance assessment are available as manually scheduled activities on the activity board. Existing HOU qualifications still determine solo coverage. CIC standard OJT is unavailable in the HOU profile under these combined rules.
- Regenerate rotations saved by earlier versions to apply the new supervisor rule to their assignments.

## Verification

Run `node --test --test-concurrency=1 *.test.cjs test.cjs engine/*.cjs`. The test log includes coverage for both paperwork modes, a conflicting shift-end event, an older supervisor profile with instructor flags, and the previous OJT regression fixtures. The Chromium wrapper could not launch because its binary was missing, so browser and visual behavior remain unverified in this environment. This is a localized Operations and Training refresh.
