# RosterIQ v0.9.9.8

Extract into a new folder and open index.html. Export your database before updating. The backup format is unchanged.

Generate Rotation still tries the full posted roster first. After a failed full search, it checks up to five earlier endpoints and shows the first independently audited coverage-only draft it finds. The draft covers a continuous prefix and shows the remainder as unscheduled. Existing complete results are retained until you choose to view the partial draft. Partial drafts cannot be used as the basis for live replanning.

When a qualifications-based gap is detected, the app tests up to six individual extensions in whole hours, capped at ten total scheduled hours in this prototype. A holdover is shown only when the scheduler finds a full audited rotation under that scenario. The proposal does not change the roster. Eligibility, availability, off-duty history and overtime selection rules still require verification. When no tested holdover works, the app identifies a qualification and the first coverage time for a potential call-in. Named call-in selection, combined holdovers and assignment islands after the first gap are outstanding. A bounded search can miss feasible drafts or overtime options.

All 21 Node test entries passed, including a valid early rotation with a later gap, a one-hour holdover, and a call-in qualification when no tested extension could cover the schedule. Browser testing remains outstanding. The audit uses configured prototype rules.

Run the tests with `node --test --test-concurrency=1 *.test.cjs test.cjs engine/*.cjs`.
