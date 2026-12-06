# RosterIQ v0.9.10

Extract into a new folder and open index.html. Export your current workspace before upgrading. The backup format is unchanged.

Generate Rotation still tries full coverage first. If that search fails, the worker tries a coverage-only draft across the same planning window, with explicit required vacancies. The independent audit checks assignments, position qualifications, duty, recovery, and other configured rules. Vacancies are allowed only in a flagged draft. Required vacancies are listed by time and station; the card view marks them Uncovered.

A prior full rotation stays visible until the supervisor chooses View partial draft. An empty roster displays the required coverage as vacant from midnight to the selected planning end, or across the calendar day if no end is selected. Invalid inputs still return errors. If the draft search cannot finish, the earlier-prefix fallback remains available.

Relief options still compare bounded one- or two-person holdovers in whole hours. Without a checked holdover, the result identifies the first gap to investigate for call-in coverage. Named call-ins, off-duty history, facility-specific legal validation, and guarantees of optimal coverage remain open.

## Verification

All 28 Node test entries passed, including resumed assignments after an Expo vacancy, rejection of the same vacancies in a complete rotation, a zero-person roster, prior holdover tests, and both worker sources. Browser visual testing was not performed in this increment.
