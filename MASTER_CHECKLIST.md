# v0.9.9.9 verification status

Statuses apply to this release. NOT STARTED means no acceptance work was completed for the item in this increment. Some such items have prototype support in v0.9.9.8. TESTED identifies targeted evidence and does not imply broad acceptance. Commercial gates remain open. See TEST_RESULTS.md and KNOWN_LIMITATIONS.md.

# ROSTERIQ — MASTER PRODUCT DEVELOPMENT & COMMERCIAL LAUNCH SPECIFICATION

**Current version:** v9.9.8  
**Next incremental version:** v9.9.9  
**Product name:** RosterIQ  
**Tagline:** Intelligent scheduling. Human-centered leadership.

## MISSION

Transform RosterIQ into a premium, intelligent, scalable and commercially viable workforce scheduling application that organizations are willing to purchase because it measurably improves operational efficiency, employee welfare, workforce development and leadership decision-making.

RosterIQ should not simply schedule employees. It should help leaders lead their employees.

Build something that eases the mind of the boss who loves their employees but struggles to develop the best possible schedule. Make it novel, profound, efficient and human-centered.

## DEVELOPMENT AUTHORIZATION

Act as my senior software engineer, mathematical optimization specialist, systems architect, database engineer, UI/UX designer, quality assurance engineer and commercial product development advisor.

You have authorization to make reasonable technical, architectural and design decisions without repeatedly requesting approval.

Use the attached v9.9.8 application as the authoritative development baseline. It supersedes previous versions.

Do not start over unnecessarily. Preserve the existing interface, database and working functionality while correcting architectural weaknesses.

Perform actual development, integration and testing. Do not simply return additional plans, mockups or isolated demonstrations.

Maintain this checklist throughout development.

Classify each requirement as:

- NOT STARTED
- IN DEVELOPMENT
- IMPLEMENTED
- TESTED
- ACCEPTED
- BLOCKED

A requirement is not accepted merely because code exists. It must be integrated into the actual application and successfully tested.

---

# PHASE 1 — COMPLETE APPLICATION AUDIT

Priority: CRITICAL

- **NOT STARTED** — Inspect the entire v9.9.8 source code.
- **IN DEVELOPMENT** — Audit every application component.
- **IN DEVELOPMENT** — Audit every button, setting, navigation control and workflow.
- **NOT STARTED** — Identify existing functionality.
- **NOT STARTED** — Identify incomplete functionality.
- **NOT STARTED** — Identify defective functionality.
- **NOT STARTED** — Identify redundant or obsolete code.
- **NOT STARTED** — Identify architectural weaknesses.
- **NOT STARTED** — Identify mathematical scheduling weaknesses.
- **NOT STARTED** — Identify processing bottlenecks.
- **NOT STARTED** — Identify security vulnerabilities.
- **NOT STARTED** — Identify database retention risks.
- **IN DEVELOPMENT** — Compare existing functionality against this entire specification.
- **NOT STARTED** — Reproduce known scheduling failures.
- **NOT STARTED** — Establish measurable performance baselines.
- **TESTED** — Preserve a backup of the current application.
- **TESTED** — Establish stable and experimental development branches.
- **NOT STARTED** — Begin correcting deficiencies immediately after the audit.

Do not assume previous development claims or reported test results establish reliability.

# PHASE 2 — PROFESSIONAL MATHEMATICAL SCHEDULING ENGINE

Priority: CRITICAL

The generator is the heart of RosterIQ. It must be reliable before the product can be commercially viable.

- **IN DEVELOPMENT** — Replace or substantially overhaul inadequate heuristic scheduling algorithms.
- **NOT STARTED** — Evaluate Google OR-Tools CP-SAT or an equivalent professional optimization engine.
- **NOT STARTED** — Support arbitrary personnel selections.
- **TESTED** — Support arbitrary employee ordering.
- **NOT STARTED** — Support arbitrary staffing levels within documented system limits.
- **NOT STARTED** — Support arbitrary shift start times and durations.
- **NOT STARTED** — Support arbitrary qualifications.
- **NOT STARTED** — Support arbitrary training requirements.
- **NOT STARTED** — Support multiple shifts per employee.
- **TESTED** — Support cross-midnight shifts.
- **NOT STARTED** — Support continuous 24/7 operations.
- **NOT STARTED** — Separate mandatory constraints from optimization objectives.
- **NOT STARTED** — Evaluate complete daily rotations rather than isolated assignments.
- **NOT STARTED** — Establish mandatory position coverage.
- **NOT STARTED** — Optimize training, recovery, fairness and productivity.
- **NOT STARTED** — Evaluate competing scheduling solutions.
- **NOT STARTED** — Retain the best validated solution found.
- **NOT STARTED** — Preserve the previous valid rotation if optimization fails.
- **NOT STARTED** — Distinguish proven infeasibility from incomplete searches.
- **NOT STARTED** — Explain specific scheduling conflicts.
- **NOT STARTED** — Identify the exact time a conflict occurs.
- **NOT STARTED** — Identify the qualifications needed to resolve conflicts.
- **NOT STARTED** — Never silently relax mandatory requirements.
- **NOT STARTED** — Independently validate every generated rotation.
- **NOT STARTED** — Integrate the improved engine into the actual Generate Rotation button.
- **NOT STARTED** — Eliminate unnecessary settings adjustments before generation.
- **IN DEVELOPMENT** — Generate valid portions of a rotation when other portions cannot be staffed.
- **NOT STARTED** — Clearly identify uncovered positions and time periods.
- **NOT STARTED** — Never present a partially staffed rotation as fully operationally valid.
- **NOT STARTED** — Support configurable optimization priorities.
- **NOT STARTED** — Support cancellation.
- **NOT STARTED** — Maintain interface responsiveness during generation.

The generator must not be hardcoded around specific employees, example schedules, staffing arrangements or facility names.

# PHASE 3 — INTELLIGENT STAFFING AND OVERTIME

Priority: CRITICAL

Make RosterIQ capable of identifying and recommending solutions to staffing shortages.

- **NOT STARTED** — Automatically detect staffing shortages.
- **NOT STARTED** — Identify exact shortage start and end times.
- **NOT STARTED** — Identify required employee qualifications.
- **NOT STARTED** — Calculate minimum qualified staffing.
- **NOT STARTED** — Calculate preferred qualified staffing.
- **NOT STARTED** — Identify insufficient relief opportunities.
- **NOT STARTED** — Identify insufficient training opportunities.
- **NOT STARTED** — Identify insufficient lunch opportunities.
- **NOT STARTED** — Identify insufficient recovery opportunities.
- **IN DEVELOPMENT** — Recommend overtime when necessary.
- **IN DEVELOPMENT** — Calculate call-in versus holdover options.
- **NOT STARTED** — Recommend overtime start and end times.
- **NOT STARTED** — Calculate minimum overtime hours necessary.
- **NOT STARTED** — Estimate overtime costs using configurable pay rates.
- **IN DEVELOPMENT** — Compare alternative overtime scenarios.
- **NOT STARTED** — Account for overtime eligibility.
- **NOT STARTED** — Account for intershift rest requirements.
- **NOT STARTED** — Account for cumulative duty limitations.
- **NOT STARTED** — Recommend authorized position consolidation.
- **NOT STARTED** — Recommend closing optional positions when appropriate.
- **NOT STARTED** — Identify when training must be reduced.
- **NOT STARTED** — Show the benefits of additional staffing.
- **NOT STARTED** — Generate alternative staffing scenarios.
- **NOT STARTED** — Allow supervisors to accept or reject recommendations.
- **NOT STARTED** — Never automatically authorize overtime or operational exceptions.

The application should answer: Who do I need, what qualifications must they possess, when do I need them, and for how long?

# PHASE 4 — TRAINING AND OJT OPTIMIZATION

Priority: CRITICAL

Training must be a genuine optimization objective, not an afterthought.

- **NOT STARTED** — Automatically identify developmentals from personnel profiles.
- **NOT STARTED** — Use training positions selected in personnel profiles.
- **NOT STARTED** — Automatically identify authorized instructors.
- **NOT STARTED** — Generate instructor/developmental pairings.
- **NOT STARTED** — Generate multiple training sessions per developmental.
- **NOT STARTED** — Maximize productive OJT minutes.
- **NOT STARTED** — Optimize training throughout the entire shift.
- **NOT STARTED** — Reserve qualified instructors for upcoming training opportunities.
- **NOT STARTED** — Maintain approximately 90–95% instructor continuity where feasible.
- **TESTED** — Prevent instructor changes during active training sessions.
- **NOT STARTED** — Allow appropriate instructor changes between completed sessions.
- **NOT STARTED** — Alternate eligible training teams continuously.
- **NOT STARTED** — Eliminate unnecessary gaps between training teams.
- **NOT STARTED** — Apply recovery requirements to individuals, not positions.
- **NOT STARTED** — Allow developmentals to independently cover certified positions.
- **NOT STARTED** — Prioritize training over optional position openings.
- **NOT STARTED** — Protect instructor and developmental recovery.
- **NOT STARTED** — Allocate appropriate training evaluation periods.
- **TESTED** — Distinguish evaluations from genuine breaks.
- **NOT STARTED** — Distribute instructional workloads fairly.
- **NOT STARTED** — Support simultaneous training on multiple positions.
- **NOT STARTED** — Support configurable instructor preferences.
- **NOT STARTED** — Support authorized instructor exclusions.
- **NOT STARTED** — Explain why training opportunities were missed.
- **NOT STARTED** — Explain why individual training targets were not achieved.
- **NOT STARTED** — Display meaningful training diagnostics.

Example: If two separate instructor/developmental teams are training on GC, one team should be able to begin immediately after the other completes training, provided all individual recovery and coverage requirements are satisfied.

Do not impose unnecessary position-level recovery periods.

# PHASE 5 — DAILY TRAINING TARGET HOURS

Priority: CRITICAL

- **TESTED** — Maintain a Daily Target Hours subtab under Training.
- **TESTED** — Default every developmental to a three-hour daily OJT target.
- **TESTED** — Allow individually editable targets.
- **TESTED** — Save targets by date.
- **NOT STARTED** — Support recurring targets.
- **NOT STARTED** — Treat targets as optimization goals rather than mandatory minimums.
- **NOT STARTED** — Do not treat targets as maximum training caps.
- **NOT STARTED** — Prioritize developmentals furthest below their targets.
- **NOT STARTED** — Distribute training fairly when all targets cannot be achieved.
- **NOT STARTED** — Generate additional useful training beyond targets when appropriate.
- **TESTED** — Display daily targets even when zero training is scheduled.
- **NOT STARTED** — Display scheduled training hours.
- **NOT STARTED** — Display actual completed training hours.
- **NOT STARTED** — Display remaining training shortfalls.
- **NOT STARTED** — Aggregate multiple shifts belonging to the same employee.
- **NOT STARTED** — Track weekly training progress.
- **NOT STARTED** — Track monthly training progress.
- **NOT STARTED** — Track annual training progress.
- **NOT STARTED** — Identify recurring training bottlenecks.
- **NOT STARTED** — Provide training completion forecasts with documented assumptions.

# PHASE 6 — EMPLOYEE WELFARE AND EQUITABLE SCHEDULING

Priority: CRITICAL

Employee welfare should be one of RosterIQ's defining commercial advantages.

- **NOT STARTED** — Maximize genuine employee recovery.
- **NOT STARTED** — Prefer 60-minute assignments where appropriate.
- **NOT STARTED** — Prefer 45–60-minute recovery periods where feasible.
- **NOT STARTED** — Enforce configurable minimum recovery.
- **TESTED** — Enforce maximum consecutive position duty.
- **NOT STARTED** — Calculate cumulative duty across position changes.
- **NOT STARTED** — Support separate supervisor duty parameters.
- **NOT STARTED** — Provide equitable designated lunches.
- **NOT STARTED** — Attempt common preferred lunch durations before reducing them.
- **NOT STARTED** — Enforce equal designated lunch durations where required.
- **NOT STARTED** — Minimize workload disparities among comparable employees.
- **NOT STARTED** — Normalize workloads by shift length.
- **NOT STARTED** — Account for employee qualifications.
- **NOT STARTED** — Account for instructional responsibilities.
- **NOT STARTED** — Account for supervisory responsibilities.
- **NOT STARTED** — Distinguish genuine breaks from administrative work.
- **NOT STARTED** — Distinguish genuine breaks from meetings.
- **NOT STARTED** — Distinguish genuine breaks from eLMS.
- **NOT STARTED** — Distinguish genuine breaks from standby.
- **NOT STARTED** — Distinguish genuine breaks from training evaluations.
- **NOT STARTED** — Track position-duty minutes.
- **NOT STARTED** — Track genuine recovery minutes.
- **NOT STARTED** — Track training provided.
- **NOT STARTED** — Track training received.
- **NOT STARTED** — Track administrative workloads.
- **NOT STARTED** — Track individual shift fairness.
- **NOT STARTED** — Track weekly fairness.
- **NOT STARTED** — Track pay-period fairness.
- **NOT STARTED** — Identify disproportionate workloads.
- **NOT STARTED** — Recommend corrective workload distribution.

Initial configurable optimization weights:

- OJT: 90
- Genuine recovery: 80
- Fairness: 80
- Administrative tasks: 60

Mandatory coverage and safety requirements always take precedence.

# PHASE 7 — OPERATIONAL RULES AND POSITION MANAGEMENT

Priority: HIGH

- **NOT STARTED** — Support customizable position names.
- **NOT STARTED** — Support position-specific qualifications.
- **NOT STARTED** — Support position-specific instructor authorizations.
- **NOT STARTED** — Support configurable opening times.
- **NOT STARTED** — Support configurable closing times.
- **NOT STARTED** — Support authorized position combinations.
- **NOT STARTED** — Support staffing-dependent consolidation.
- **NOT STARTED** — Support time-dependent consolidation.
- **NOT STARTED** — Support mandatory positions.
- **NOT STARTED** — Support optional positions.
- **NOT STARTED** — Support preferred positions.
- **NOT STARTED** — Support daytime scheduling profiles.
- **NOT STARTED** — Support closing scheduling profiles.
- **NOT STARTED** — Support overnight scheduling profiles.
- **NOT STARTED** — Support configurable pre-duty periods.
- **NOT STARTED** — Support configurable post-duty periods.
- **NOT STARTED** — Support minimum assignment durations.
- **NOT STARTED** — Prevent unauthorized standalone 15-minute assignments.
- **NOT STARTED** — Support direct position slides.
- **NOT STARTED** — Support configurable slide limits.
- **NOT STARTED** — Support intershift rest requirements.
- **NOT STARTED** — Support previous-day duty history.
- **NOT STARTED** — Support configurable lunch windows.
- **NOT STARTED** — Support explicitly authorized exceptions.
- **NOT STARTED** — Record the source of mandatory rules.
- **NOT STARTED** — Record rule effective dates and applicability.
- **NOT STARTED** — Prevent unauthorized rule overrides.

Initial tower scheduling preferences:

- Preferred assignment: 60 minutes.
- Maximum consecutive controller duty: 90 minutes.
- Preferred recovery: 45–60 minutes.
- Configurable minimum recovery: commonly 30 minutes.
- Pre-duty: generally 15–30 minutes.
- Post-duty: generally 30 minutes for controllers.
- Standalone assignments: generally at least 60 minutes.
- Shorter 30–45-minute assignments may be permitted for direct slides.
- Generally no more than one slide per continuous duty session.
- Separate configurable OS requirements.
- OS maximum position duty commonly configured at 120 minutes.
- OS watch coverage target approximately 80–90%, subject to applicable requirements.

These are initial configuration preferences, not universal regulatory requirements.

# PHASE 8 — INITIAL HOU-STYLE FACILITY PROFILE

Priority: HIGH

- **NOT STARTED** — Support LC, GC, CD/FD, CIC and HC.
- **NOT STARTED** — Support early morning LC/GC consolidation.
- **NOT STARTED** — Support early morning CD/CIC consolidation.
- **NOT STARTED** — Support deconsolidation when qualified staffing permits.
- **NOT STARTED** — Support optional HC coverage, generally 1000–1500.
- **NOT STARTED** — Prioritize training over optional HC coverage.
- **NOT STARTED** — Support closing transitions around 2030.
- **NOT STARTED** — Support authorized three-person closing configurations.
- **NOT STARTED** — Support authorized two-person closing configurations.
- **NOT STARTED** — Support configurable closing-duty exceptions where authorized.
- **NOT STARTED** — Support separate midnight-duty requirements.
- **NOT STARTED** — Support a configurable daytime planning cutoff.
- **NOT STARTED** — Support immediate midnight availability where applicable.
- **NOT STARTED** — Support LC certification implying HC certification.
- **NOT STARTED** — Support LC training implying HC training.
- **NOT STARTED** — Support configurable prerequisite qualifications.
- **NOT STARTED** — Support authorized CIC instruction requirements.
- **TESTED** — Identify qualification-based staffing conflicts.
- **NOT STARTED** — Prevent unauthorized consolidation.
- **NOT STARTED** — Prevent unauthorized duty extensions.

All HOU-specific rules must eventually exist in configurable facility profiles rather than being hardcoded into the universal mathematical engine.

# PHASE 9 — PERSONNEL MANAGEMENT

Priority: HIGH

- **NOT STARTED** — Assign permanent unique employee identifiers.
- **NOT STARTED** — Support initials and optional names.
- **NOT STARTED** — Support customizable employee roles.
- **NOT STARTED** — Support qualification profiles.
- **NOT STARTED** — Support training profiles.
- **NOT STARTED** — Support instructor authorizations.
- **NOT STARTED** — Support preferred instructors.
- **NOT STARTED** — Support recurring shifts.
- **NOT STARTED** — Support temporary shifts.
- **NOT STARTED** — Support multiple shifts per employee.
- **NOT STARTED** — Support home-area assignments.
- **NOT STARTED** — Support authorized temporary details.
- **NOT STARTED** — Support employee availability.
- **NOT STARTED** — Support qualification prerequisites.
- **NOT STARTED** — Support automatic qualification relationships.
- **NOT STARTED** — Support qualification expiration dates where applicable.
- **NOT STARTED** — Support employee archiving.
- **NOT STARTED** — Preserve historical records.
- **NOT STARTED** — Support bulk personnel entry.
- **NOT STARTED** — Support CSV imports.
- **NOT STARTED** — Support Excel imports.
- **NOT STARTED** — Support personnel exports.
- **NOT STARTED** — Detect duplicate records.
- **NOT STARTED** — Maintain employee workload history.
- **NOT STARTED** — Maintain employee training history.

Preferred personnel organization:

1. Operations Supervisors — purple.
2. CIC/OJTI personnel — green.
3. Certified Professional Controllers — blue.
4. Developmentals — amber.

Alphabetize personnel within each category.

# PHASE 10 — WATCH SCHEDULES AND SHIFT MANAGEMENT

Priority: HIGH

- **NOT STARTED** — Support recurring weekly schedules.
- **NOT STARTED** — Support rotating schedules.
- **NOT STARTED** — Support fixed schedules.
- **NOT STARTED** — Support split shifts.
- **NOT STARTED** — Support overnight shifts.
- **NOT STARTED** — Support arbitrary shift durations.
- **NOT STARTED** — Support customizable shift libraries.
- **NOT STARTED** — Support rapid bulk shift assignment.
- **NOT STARTED** — Support annual leave.
- **NOT STARTED** — Support sick leave.
- **NOT STARTED** — Support unexpected absences.
- **NOT STARTED** — Support holidays.
- **NOT STARTED** — Support overtime.
- **NOT STARTED** — Support temporary schedule changes.
- **NOT STARTED** — Support date-specific staffing.
- **NOT STARTED** — Automatically populate Daily Operations from watch schedules.
- **NOT STARTED** — Identify scheduling conflicts before rotation generation.
- **NOT STARTED** — Support weekly calendar views.
- **NOT STARTED** — Support monthly calendar views.
- **NOT STARTED** — Support annual calendar views.
- **NOT STARTED** — Support printable watch schedules.

# PHASE 11 — LIVE ROTATION MANAGEMENT

Priority: HIGH

- **NOT STARTED** — Recalculate from a selected time.
- **NOT STARTED** — Preserve completed assignments.
- **NOT STARTED** — Preserve actual duty history.
- **NOT STARTED** — Carry forward accumulated position duty.
- **NOT STARTED** — Carry forward accumulated recovery.
- **NOT STARTED** — Preserve active assignments unless relief is necessary.
- **NOT STARTED** — Handle employees leaving unexpectedly.
- **NOT STARTED** — Handle employees arriving unexpectedly.
- **NOT STARTED** — Handle unexpected position openings.
- **NOT STARTED** — Handle unexpected position closures.
- **NOT STARTED** — Minimize disruption to existing future assignments.
- **NOT STARTED** — Support assignment locking.
- **NOT STARTED** — Support manual edits.
- **NOT STARTED** — Support drag-and-drop assignments.
- **NOT STARTED** — Immediately validate manual changes.
- **NOT STARTED** — Explain violations caused by manual changes.
- **NOT STARTED** — Recommend corrective assignments.
- **NOT STARTED** — Support undo.
- **NOT STARTED** — Support redo.
- **NOT STARTED** — Compare revised rotations with previous rotations.
- **NOT STARTED** — Maintain an auditable revision history.

# PHASE 12 — OFF-POSITION ACTIVITY MANAGEMENT

Priority: HIGH

- **NOT STARTED** — Create a dedicated activity board.
- **NOT STARTED** — Display available off-position employees.
- **NOT STARTED** — Support drag-and-drop assignments.
- **NOT STARTED** — Support mobile tap-to-assign.
- **NOT STARTED** — Support administrative work.
- **NOT STARTED** — Support meetings.
- **NOT STARTED** — Support eLMS.
- **NOT STARTED** — Support self-study.
- **NOT STARTED** — Support training documentation.
- **NOT STARTED** — Support training evaluations.
- **NOT STARTED** — Support genuine breaks.
- **NOT STARTED** — Support standby.
- **NOT STARTED** — Support customizable activities.
- **NOT STARTED** — Support task priorities.
- **NOT STARTED** — Support task deadlines.
- **NOT STARTED** — Support task durations.
- **NOT STARTED** — Support recurring tasks.
- **NOT STARTED** — Automatically schedule appropriate activities.
- **NOT STARTED** — Protect required recovery.
- **NOT STARTED** — Track scheduled versus completed activities.
- **NOT STARTED** — Provide daily activity summaries.

# PHASE 13 — PROCESSING SPEED AND PERFORMANCE

Priority: CRITICAL

- **NOT STARTED** — Implement efficient mathematical constraint modeling.
- **NOT STARTED** — Cache employee qualifications.
- **NOT STARTED** — Cache instructor eligibility.
- **NOT STARTED** — Eliminate redundant calculations.
- **NOT STARTED** — Implement intelligent search pruning.
- **NOT STARTED** — Implement scheduling lookahead.
- **NOT STARTED** — Reuse previous feasible solutions.
- **NOT STARTED** — Support mathematical warm starts.
- **NOT STARTED** — Support multicore processing.
- **NOT STARTED** — Support parallel area generation.
- **NOT STARTED** — Execute generation outside the main interface thread.
- **NOT STARTED** — Maintain interface responsiveness.
- **NOT STARTED** — Provide meaningful generation progress.
- **NOT STARTED** — Support cancellation.
- **NOT STARTED** — Support configurable time budgets.
- **NOT STARTED** — Provide Rapid optimization mode.
- **NOT STARTED** — Provide Balanced optimization mode.
- **NOT STARTED** — Provide Deep optimization mode.
- **NOT STARTED** — Retain the best validated solution.
- **NOT STARTED** — Benchmark performance on representative consumer hardware.

Proposed performance targets:

| Staffing | Target |
|---|---|
| 5–10 employees | 1–2 seconds |
| 10–25 employees | 5 seconds |
| 25–50 employees | 10 seconds |
| 50–100 employees | 20 seconds |
| 300+ employees across multiple areas | 60 seconds |
| 1,000+ employees across multiple areas | 120 seconds |
| Live partial recalculation | 1–5 seconds |

These are benchmark targets, not guaranteed performance claims. Every mode must enforce mandatory constraints.

# PHASE 14 — UNIVERSAL GENERATOR INTEGRATION

Priority: CRITICAL FOR COMMERCIAL SCALABILITY

- **NOT STARTED** — Remove hardcoded facility-specific scheduling assumptions.
- **NOT STARTED** — Create a universal scheduling data model.
- **NOT STARTED** — Create configurable facility profiles.
- **NOT STARTED** — Create configurable employee roles.
- **NOT STARTED** — Create configurable positions.
- **NOT STARTED** — Create configurable qualification relationships.
- **NOT STARTED** — Create configurable training relationships.
- **NOT STARTED** — Create configurable operational rules.
- **NOT STARTED** — Create configurable optimization objectives.
- **NOT STARTED** — Support facility-level rule inheritance.
- **NOT STARTED** — Support area-level rule inheritance.
- **NOT STARTED** — Support position-level rules.
- **NOT STARTED** — Support shift-level rules.
- **NOT STARTED** — Protect higher-level mandatory requirements.
- **NOT STARTED** — Support independent facility configuration exports.
- **NOT STARTED** — Support reusable facility templates.
- **NOT STARTED** — Support contract towers.
- **NOT STARTED** — Support ATCT facilities.
- **NOT STARTED** — Support TRACON facilities.
- **NOT STARTED** — Support up/down facilities.
- **NOT STARTED** — Support ARTCC facilities.
- **NOT STARTED** — Support military facilities.
- **NOT STARTED** — Support custom facilities.
- **NOT STARTED** — Support non-aviation industries without rewriting the core engine.
- **IN DEVELOPMENT** — Integrate the universal engine into the actual application.

# PHASE 15 — MULTI-AREA FACILITY INTEGRATION

Priority: CRITICAL FOR ENTERPRISE

- **NOT STARTED** — Establish a facility-level organizational hierarchy.
- **NOT STARTED** — Support independent scheduling areas.
- **NOT STARTED** — Create facility leadership dashboards.
- **NOT STARTED** — Create area-specific dashboards.
- **NOT STARTED** — Assign personnel to permanent home areas.
- **NOT STARTED** — Maintain independent area qualifications.
- **NOT STARTED** — Maintain independent area positions.
- **NOT STARTED** — Maintain independent area schedules.
- **NOT STARTED** — Maintain independent area training requirements.
- **NOT STARTED** — Maintain independent area operating rules.
- **NOT STARTED** — Support explicitly authorized temporary details.
- **NOT STARTED** — Prevent unauthorized cross-area assignments.
- **NOT STARTED** — Prevent simultaneous assignments across areas.
- **NOT STARTED** — Validate shared personnel facility-wide.
- **NOT STARTED** — Generate independent area rotations.
- **NOT STARTED** — Generate multiple areas in parallel.
- **NOT STARTED** — Prevent one area's failure from invalidating unrelated areas.
- **NOT STARTED** — Support centralized facility analytics.
- **NOT STARTED** — Support centralized staffing oversight.
- **NOT STARTED** — Support centralized training oversight.
- **NOT STARTED** — Hide unnecessary area controls for small facilities.
- **NOT STARTED** — Test a fictional seven-area ARTCC with 300+ employees.
- **NOT STARTED** — Stress-test fictional facilities with 1,000–2,000 employees.

The same application should serve a five-person contract tower or a large multi-area organization.

# PHASE 16 — PREMIUM USER INTERFACE

Priority: HIGH

- **NOT STARTED** — Preserve the existing preferred application workflow.
- **NOT STARTED** — Establish a consistent premium visual identity.
- **NOT STARTED** — Maintain professional navy-and-white branding.
- **NOT STARTED** — Maintain modern rounded-card designs.
- **NOT STARTED** — Implement accessible light mode.
- **NOT STARTED** — Implement accessible dark mode.
- **NOT STARTED** — Target WCAG 2.2 AA accessibility where applicable.
- **NOT STARTED** — Eliminate inconsistent fonts.
- **NOT STARTED** — Eliminate inconsistent spacing.
- **NOT STARTED** — Eliminate unnecessary navigation.
- **NOT STARTED** — Maintain persistent navigation.
- **NOT STARTED** — Create a useful home dashboard.
- **NOT STARTED** — Provide direct access to Daily Operations.
- **NOT STARTED** — Provide direct access to Personnel.
- **NOT STARTED** — Provide direct access to Training.
- **NOT STARTED** — Provide direct access to Watch Schedules.
- **NOT STARTED** — Provide direct access to Analytics.
- **NOT STARTED** — Provide direct access to Facility Settings.
- **NOT STARTED** — Provide direct access to Rule Library.
- **NOT STARTED** — Support desktop layouts.
- **NOT STARTED** — Support tablet layouts.
- **NOT STARTED** — Support mobile layouts.
- **NOT STARTED** — Provide contextual help.
- **NOT STARTED** — Provide meaningful empty states.
- **NOT STARTED** — Provide understandable error messages.
- **NOT STARTED** — Provide first-time onboarding.
- **NOT STARTED** — Include a fictional demonstration facility.
- **NOT STARTED** — Make Generate Rotation immediately generate and display results.

The application should look and feel like professionally developed commercial software, not a collection of disconnected prototype components.

# PHASE 17 — ROTATION DISPLAY AND REPORTING

Priority: HIGH

- **NOT STARTED** — Maintain chronological time-row rotation grids.
- **NOT STARTED** — Support customizable position columns.
- **NOT STARTED** — Clearly display instructor/developmental pairings.
- **NOT STARTED** — Clearly identify training assignments.
- **NOT STARTED** — Display training session durations.
- **NOT STARTED** — Merge consecutive unchanged assignments.
- **NOT STARTED** — Eliminate unnecessary 15-minute visual divisions.
- **NOT STARTED** — Display directional position-slide arrows.
- **NOT STARTED** — Display eligible lunch windows.
- **NOT STARTED** — Display scheduled lunches.
- **NOT STARTED** — Display genuine breaks.
- **NOT STARTED** — Display administrative activities.
- **NOT STARTED** — Display individual employee timelines.
- **NOT STARTED** — Display position-specific timelines.
- **NOT STARTED** — Display daily training targets.
- **NOT STARTED** — Display training shortfalls.
- **NOT STARTED** — Display uncovered positions.
- **NOT STARTED** — Display staffing warnings.
- **NOT STARTED** — Display overtime recommendations.
- **NOT STARTED** — Support clean printable rotations.
- **NOT STARTED** — Support PDF exports.
- **NOT STARTED** — Support Excel exports.
- **NOT STARTED** — Support black-and-white printing.
- **NOT STARTED** — Support customizable reports.

# PHASE 18 — LEADERSHIP ANALYTICS

Priority: COMMERCIAL DIFFERENTIATOR

- **NOT STARTED** — Create an employee welfare dashboard.
- **NOT STARTED** — Create a training performance dashboard.
- **NOT STARTED** — Create a staffing efficiency dashboard.
- **NOT STARTED** — Create an overtime dashboard.
- **NOT STARTED** — Track daily position utilization.
- **NOT STARTED** — Track individual workload distribution.
- **NOT STARTED** — Track training target achievement.
- **NOT STARTED** — Track instructor utilization.
- **NOT STARTED** — Track genuine recovery time.
- **NOT STARTED** — Track lunch equity.
- **NOT STARTED** — Track staffing shortages.
- **NOT STARTED** — Track overtime requirements.
- **NOT STARTED** — Track historical scheduling patterns.
- **NOT STARTED** — Identify recurring staffing bottlenecks.
- **NOT STARTED** — Identify recurring training bottlenecks.
- **NOT STARTED** — Identify potentially inequitable workload patterns.
- **NOT STARTED** — Forecast staffing requirements using available data.
- **NOT STARTED** — Compare alternative staffing configurations.
- **NOT STARTED** — Provide weekly leadership summaries.
- **NOT STARTED** — Provide monthly leadership summaries.
- **NOT STARTED** — Provide facility-wide reports.
- **NOT STARTED** — Export management reports.
- **NOT STARTED** — Explain recommendations in understandable language.
- **NOT STARTED** — Avoid unsupported employee performance or health conclusions.

# PHASE 19 — PROFESSIONAL DATABASE ARCHITECTURE

Priority: CRITICAL

- **NOT STARTED** — Evaluate SQLite for offline desktop operation.
- **NOT STARTED** — Evaluate PostgreSQL for enterprise operation.
- **IN DEVELOPMENT** — Implement versioned database schemas.
- **IN DEVELOPMENT** — Implement safe database migrations.
- **NOT STARTED** — Preserve existing personnel information.
- **NOT STARTED** — Preserve existing qualifications.
- **NOT STARTED** — Preserve existing training profiles.
- **NOT STARTED** — Preserve existing schedules.
- **NOT STARTED** — Preserve existing settings.
- **NOT STARTED** — Preserve historical rotations.
- **NOT STARTED** — Implement automatic backups.
- **NOT STARTED** — Implement rolling recovery snapshots.
- **NOT STARTED** — Implement pre-update backups.
- **IN DEVELOPMENT** — Implement complete database restoration.
- **NOT STARTED** — Implement JSON imports and exports.
- **TESTED** — Validate imported data.
- **TESTED** — Provide import previews.
- **TESTED** — Prevent silent database overwrites.
- **NOT STARTED** — Prevent accidental database deletion.
- **NOT STARTED** — Test recovery after application failure.
- **NOT STARTED** — Test migration from v9.9.8.
- **NOT STARTED** — Maintain data portability.
- **NOT STARTED** — Avoid unnecessary vendor lock-in.

# PHASE 20 — APPLICATION DISTRIBUTION

Priority: COMMERCIAL REQUIREMENT

- **NOT STARTED** — Develop an installable macOS application.
- **NOT STARTED** — Develop an installable Windows application.
- **NOT STARTED** — Maintain a browser-based demonstration version.
- **NOT STARTED** — Maintain fully offline desktop functionality.
- **NOT STARTED** — Package the mathematical engine with the application.
- **NOT STARTED** — Eliminate unnecessary customer-installed dependencies.
- **NOT STARTED** — Eliminate mandatory recurring AI API fees.
- **NOT STARTED** — Implement application version management.
- **NOT STARTED** — Implement reliable software updates.
- **NOT STARTED** — Implement update rollback.
- **NOT STARTED** — Implement appropriate application signing.
- **BLOCKED** — Complete macOS notarization where applicable.
- **NOT STARTED** — Establish Windows signing and distribution.
- **NOT STARTED** — Evaluate iOS companion applications.
- **NOT STARTED** — Evaluate Android companion applications.
- **NOT STARTED** — Evaluate App Store distribution.
- **NOT STARTED** — Provide installation documentation.
- **NOT STARTED** — Provide system requirements.
- **NOT STARTED** — Provide troubleshooting documentation.

Development environment:

- MacBook Air M4.
- 24 GB RAM.
- macOS Sequoia 15.7.4.

Evaluate Python, Google OR-Tools, SQLite, Electron, Node.js, Git, Playwright, pytest, PostgreSQL and FastAPI.

Select the most appropriate architecture rather than adopting unnecessary technologies.

# PHASE 21 — SECURITY AND PRIVACY

Priority: COMMERCIAL REQUIREMENT

- **NOT STARTED** — Conduct a formal security risk assessment.
- **NOT STARTED** — Implement secure authentication for shared deployments.
- **NOT STARTED** — Implement role-based access controls.
- **NOT STARTED** — Support administrator permissions.
- **NOT STARTED** — Support facility leadership permissions.
- **NOT STARTED** — Support area leadership permissions.
- **NOT STARTED** — Support supervisor permissions.
- **NOT STARTED** — Support read-only permissions.
- **NOT STARTED** — Protect sensitive personnel information.
- **NOT STARTED** — Minimize unnecessary data collection.
- **NOT STARTED** — Implement appropriate encryption at rest.
- **NOT STARTED** — Implement encryption in transit.
- **NOT STARTED** — Implement secure credential storage.
- **NOT STARTED** — Implement audit logging.
- **NOT STARTED** — Implement secure session management.
- **NOT STARTED** — Implement secure backups.
- **NOT STARTED** — Implement configurable data retention.
- **NOT STARTED** — Establish vulnerability reporting.
- **NOT STARTED** — Conduct dependency security scanning.
- **NOT STARTED** — Conduct independent security testing.
- **NOT STARTED** — Establish incident response procedures.
- **NOT STARTED** — Publish a privacy policy.
- **NOT STARTED** — Prevent unauthorized external transmission of customer information.

# PHASE 22 — ENTERPRISE COLLABORATION

Priority: ENTERPRISE

- **NOT STARTED** — Support multiple authorized users.
- **NOT STARTED** — Support centralized facility databases.
- **NOT STARTED** — Support simultaneous area-level access.
- **NOT STARTED** — Support conflict-safe concurrent editing.
- **NOT STARTED** — Support controlled schedule publishing.
- **NOT STARTED** — Support approval workflows.
- **NOT STARTED** — Support role-based historical record access.
- **NOT STARTED** — Support centralized rule management.
- **NOT STARTED** — Support secure synchronization.
- **NOT STARTED** — Support organizational account administration.
- **NOT STARTED** — Evaluate single sign-on.
- **NOT STARTED** — Evaluate self-hosted deployments.
- **NOT STARTED** — Evaluate on-premises deployments.
- **NOT STARTED** — Support enterprise backup and recovery.
- **NOT STARTED** — Establish appropriate enterprise service-level commitments.

# PHASE 23 — COMPREHENSIVE TESTING AND VALIDATION

Priority: NON-NEGOTIABLE

- **NOT STARTED** — Create an independent mathematical rotation validator.
- **TESTED** — Test known feasible scenarios.
- **TESTED** — Test known infeasible scenarios.
- **TESTED** — Test arbitrary employee ordering.
- **NOT STARTED** — Test minimum staffing.
- **NOT STARTED** — Test excessive staffing.
- **NOT STARTED** — Test qualification shortages.
- **NOT STARTED** — Test instructor shortages.
- **NOT STARTED** — Test multiple developmentals.
- **NOT STARTED** — Test multiple training positions.
- **NOT STARTED** — Test repeated training sessions.
- **NOT STARTED** — Test alternating training teams.
- **TESTED** — Test instructor continuity.
- **TESTED** — Test daily training targets.
- **NOT STARTED** — Test equal designated lunches.
- **NOT STARTED** — Test genuine recovery.
- **NOT STARTED** — Test maximum consecutive duty.
- **NOT STARTED** — Test position slides.
- **NOT STARTED** — Test pre-duty and post-duty requirements.
- **TESTED** — Test overnight operations.
- **TESTED** — Test closing transitions.
- **TESTED** — Test split shifts.
- **NOT STARTED** — Test multiple shifts per employee.
- **NOT STARTED** — Test unexpected absences.
- **TESTED** — Test overtime recommendations.
- **NOT STARTED** — Test multi-area assignments.
- **IN DEVELOPMENT** — Test large-facility performance.
- **NOT STARTED** — Test optimization cancellation.
- **NOT STARTED** — Test solver timeouts.
- **NOT STARTED** — Test previous rotation preservation.
- **NOT STARTED** — Test every navigation control.
- **NOT STARTED** — Test every settings control.
- **NOT STARTED** — Test the actual Generate Rotation button.
- **IN DEVELOPMENT** — Test database import and export.
- **TESTED** — Test database retention.
- **IN DEVELOPMENT** — Test database migration.
- **IN DEVELOPMENT** — Test database restoration.
- **NOT STARTED** — Test application upgrades.
- **NOT STARTED** — Test application rollback.
- **NOT STARTED** — Test offline functionality.
- **NOT STARTED** — Test macOS installation.
- **NOT STARTED** — Test Windows installation.
- **NOT STARTED** — Test browser compatibility.
- **NOT STARTED** — Test mobile responsiveness.
- **NOT STARTED** — Test dark mode.
- **NOT STARTED** — Test light mode.
- **NOT STARTED** — Test printing.
- **NOT STARTED** — Test report exports.
- **NOT STARTED** — Test accessibility.
- **NOT STARTED** — Test realistic end-to-end workflows.

Proposed automated testing targets:

| Category | Scenarios |
|---|---:|
| General mathematical scheduling | 1,000 |
| Instructor continuity | 100 |
| Alternating training teams | 100 |
| Lunch and recovery | 200 |
| Minimum staffing and infeasibility | 200 |
| Overtime recommendations | 100 |
| Universal facility configurations | 150 |
| Multi-area operations | 200 |
| Large-facility stress testing | 100 |
| Live rotation changes | 100 |
| Database and migration | 100 |
| Interface and offline functionality | 150 |
| Non-aviation configurations | 200 |
| TOTAL | 2,700 |

Test quality is more important than artificially inflated test counts.

- **TESTED** — Execute actual tests.
- **TESTED** — Record actual pass/fail results.
- **TESTED** — Record actual processing times.
- **NOT STARTED** — Record optimization quality.
- **NOT STARTED** — Compare performance against previous releases.
- **NOT STARTED** — Correct critical failures.
- **TESTED** — Publish known limitations.
- **NOT STARTED** — Establish continuous integration.
- **NOT STARTED** — Obtain independent technical review.

Never fabricate test results.

# PHASE 24 — NON-AVIATION EXPANSION

Priority: LONG-TERM COMMERCIAL GROWTH

- **NOT STARTED** — Develop an aviation facility template.
- **NOT STARTED** — Develop an emergency dispatch template.
- **NOT STARTED** — Develop a healthcare staffing template.
- **NOT STARTED** — Develop a manufacturing template.
- **NOT STARTED** — Develop a warehouse operations template.
- **NOT STARTED** — Develop a security staffing template.
- **NOT STARTED** — Develop a restaurant staffing template.
- **NOT STARTED** — Develop an emergency services template.
- **NOT STARTED** — Develop a general workforce template.
- **NOT STARTED** — Support custom industry templates.
- **NOT STARTED** — Validate industry-specific requirements.
- **NOT STARTED** — Avoid applying aviation rules universally.
- **NOT STARTED** — Demonstrate that the same mathematical engine supports multiple industries.

Focus initial commercialization on one validated customer segment before expanding broadly.

# PHASE 25 — MARKET VALIDATION

Priority: BEGIN IN PARALLEL WITH DEVELOPMENT

- **NOT STARTED** — Identify competing scheduling applications.
- **NOT STARTED** — Analyze competitor features.
- **NOT STARTED** — Analyze competitor pricing.
- **NOT STARTED** — Identify underserved customer segments.
- **NOT STARTED** — Identify the most commercially promising initial market.
- **NOT STARTED** — Interview prospective customers.
- **NOT STARTED** — Interview operational supervisors.
- **NOT STARTED** — Interview facility managers.
- **NOT STARTED** — Interview business owners.
- **NOT STARTED** — Identify expensive scheduling problems.
- **NOT STARTED** — Determine willingness to pay.
- **NOT STARTED** — Establish measurable product differentiation.
- **NOT STARTED** — Recruit beta testers.
- **NOT STARTED** — Collect structured feedback.
- **NOT STARTED** — Measure customer time savings.
- **NOT STARTED** — Measure scheduling quality improvements.
- **NOT STARTED** — Measure training improvements.
- **NOT STARTED** — Measure staffing efficiency improvements.
- **NOT STARTED** — Measure customer satisfaction.
- **BLOCKED** — Secure initial paying customers.
- **BLOCKED** — Obtain authorized testimonials.
- **NOT STARTED** — Develop measurable case studies.

Do not wait until every enterprise feature is complete before validating customer demand.

# PHASE 26 — PRODUCT EDITIONS AND PRICING

Priority: COMMERCIAL LAUNCH

Develop two primary product editions.

ROSTERIQ PROFESSIONAL:

- Offline operation.
- Local database.
- Individual supervisor and small facility scheduling.
- Mathematical optimization.
- Training optimization.
- Employee welfare analytics.
- Staffing and overtime recommendations.
- Printable and exportable rotations.

ROSTERIQ ENTERPRISE:

- Multi-user collaboration.
- Multi-area facility management.
- Centralized database.
- Advanced analytics.
- Organizational permissions.
- Enterprise security.
- Centralized oversight.
- Organizational licensing.

Commercial requirements:

- **NOT STARTED** — Define Professional edition features.
- **NOT STARTED** — Define Enterprise edition features.
- **NOT STARTED** — Evaluate one-time purchase pricing.
- **NOT STARTED** — Evaluate optional paid upgrades.
- **NOT STARTED** — Evaluate organizational subscriptions.
- **NOT STARTED** — Evaluate per-facility licensing.
- **NOT STARTED** — Evaluate enterprise implementation fees.
- **NOT STARTED** — Evaluate customer support pricing.
- **NOT STARTED** — Establish a free demonstration or trial.
- **BLOCKED** — Implement secure payment processing.
- **NOT STARTED** — Implement appropriate license management.
- **NOT STARTED** — Support offline license verification.
- **NOT STARTED** — Establish refund policies.
- **NOT STARTED** — Establish software maintenance policies.
- **NOT STARTED** — Validate pricing with prospective customers.
- **NOT STARTED** — Establish sustainable revenue and support models.

# PHASE 27 — BUSINESS, LEGAL AND INTELLECTUAL PROPERTY

Priority: BEFORE COMMERCIAL DISTRIBUTION

- **NOT STARTED** — Conduct a trademark search for RosterIQ.
- **NOT STARTED** — Verify brand availability.
- **NOT STARTED** — Verify domain availability.
- **NOT STARTED** — Establish an appropriate business entity.
- **BLOCKED** — Establish business banking.
- **NOT STARTED** — Establish business accounting.
- **NOT STARTED** — Establish tax processes.
- **NOT STARTED** — Document software ownership.
- **NOT STARTED** — Document source code ownership.
- **NOT STARTED** — Review third-party software licenses.
- **NOT STARTED** — Maintain open-source license notices.
- **NOT STARTED** — Review intellectual property protection.
- **NOT STARTED** — Establish software licensing agreements.
- **NOT STARTED** — Establish customer terms of service.
- **NOT STARTED** — Establish an end-user license agreement.
- **NOT STARTED** — Establish a privacy policy.
- **NOT STARTED** — Establish appropriate liability provisions.
- **NOT STARTED** — Evaluate technology errors and omissions insurance.
- **NOT STARTED** — Evaluate cyber liability insurance.
- **BLOCKED** — Obtain appropriate professional legal review.

# PHASE 28 — FAA ETHICS AND OPERATIONAL AUTHORIZATION

Priority: NON-NEGOTIABLE FOR OFFICIAL FAA USE

I am currently employed as an FAA Air Traffic Control Operations Supervisor.

- **BLOCKED** — Obtain written outside-business guidance.
- **BLOCKED** — Obtain written intellectual property ownership guidance.
- **NOT STARTED** — Obtain conflict-of-interest guidance.
- **NOT STARTED** — Separate commercial development from official government duties.
- **NOT STARTED** — Use personal time and equipment.
- **NOT STARTED** — Avoid unauthorized government resources.
- **NOT STARTED** — Avoid unauthorized internal FAA information.
- **TESTED** — Use fictional personnel data during development.
- **NOT STARTED** — Verify applicable public FAA orders.
- **NOT STARTED** — Verify applicable collective bargaining agreements.
- **NOT STARTED** — Verify rule effective dates.
- **NOT STARTED** — Verify rule applicability.
- **NOT STARTED** — Establish configurable local rule libraries.
- **NOT STARTED** — Distinguish mandatory requirements from preferences.
- **NOT STARTED** — Establish a formal authorized evaluation pathway.
- **NOT STARTED** — Complete applicable operational reviews.
- **NOT STARTED** — Complete applicable security reviews.
- **BLOCKED** — Obtain agency authorization before official operational deployment.
- **TESTED** — Preserve supervisory decision-making authority.
- **TESTED** — Never represent RosterIQ as FAA-approved without authorization.

Commercial sales outside the FAA and official FAA authorization are separate milestones.

Do not use actual FAA personnel records or restricted operational information during development.

# PHASE 29 — BRAND, WEBSITE AND MARKETING

Priority: COMMERCIAL LAUNCH

- **NOT STARTED** — Finalize the RosterIQ logo.
- **NOT STARTED** — Establish professional brand guidelines.
- **NOT STARTED** — Establish a consistent color palette.
- **NOT STARTED** — Secure an appropriate domain.
- **NOT STARTED** — Build a professional product website.
- **NOT STARTED** — Establish a compelling value proposition.
- **NOT STARTED** — Create a product demonstration video.
- **NOT STARTED** — Create professional application screenshots.
- **NOT STARTED** — Create an interactive fictional demonstration.
- **NOT STARTED** — Create a pricing page.
- **NOT STARTED** — Create a feature comparison page.
- **NOT STARTED** — Create an industry solutions page.
- **NOT STARTED** — Create a customer contact page.
- **NOT STARTED** — Create a support portal.
- **NOT STARTED** — Create a documentation center.
- **NOT STARTED** — Establish customer onboarding.
- **NOT STARTED** — Establish professional business email.
- **NOT STARTED** — Establish appropriate website analytics.
- **NOT STARTED** — Establish search engine optimization.
- **NOT STARTED** — Develop targeted sales materials.
- **NOT STARTED** — Develop a concise product demonstration.
- **NOT STARTED** — Develop an organizational sales presentation.
- **NOT STARTED** — Establish a beta customer program.
- **NOT STARTED** — Establish a referral program.
- **NOT STARTED** — Establish a LinkedIn presence.
- **NOT STARTED** — Develop educational leadership content.
- **NOT STARTED** — Identify relevant industry conferences.
- **NOT STARTED** — Identify distribution partnerships.
- **NOT STARTED** — Track customer acquisition costs.
- **NOT STARTED** — Track trial-to-purchase conversion.
- **NOT STARTED** — Track customer retention.

# PHASE 30 — CUSTOMER SUPPORT AND MAINTENANCE

Priority: COMMERCIAL REQUIREMENT

- **NOT STARTED** — Create a comprehensive user manual.
- **NOT STARTED** — Create video tutorials.
- **NOT STARTED** — Create a searchable knowledge base.
- **NOT STARTED** — Create troubleshooting guides.
- **NOT STARTED** — Establish customer support email.
- **NOT STARTED** — Establish bug reporting.
- **NOT STARTED** — Establish feature requests.
- **NOT STARTED** — Establish release notes.
- **NOT STARTED** — Establish a public product roadmap.
- **NOT STARTED** — Establish software update procedures.
- **NOT STARTED** — Establish critical bug response procedures.
- **NOT STARTED** — Establish security patch procedures.
- **NOT STARTED** — Establish database compatibility policies.
- **NOT STARTED** — Establish long-term maintenance procedures.
- **NOT STARTED** — Establish customer feedback review cycles.
- **NOT STARTED** — Maintain a stable production release.
- **NOT STARTED** — Maintain an experimental development branch.

---

# COMMERCIAL DEVELOPMENT PRIORITY MATRIX

| Priority | Development milestone | Weight |
|---|---|---:|
| 1 | Reliable mathematical scheduling engine | 20% |
| 2 | Training and employee welfare optimization | 15% |
| 3 | Intelligent staffing and overtime | 10% |
| 4 | Universal generator | 10% |
| 5 | Multi-area integration | 5% |
| 6 | Premium interface and usability | 5% |
| 7 | Database reliability and distribution | 10% |
| 8 | Security and privacy | 5% |
| 9 | Independent testing and validation | 10% |
| 10 | Legal and intellectual property review | 3% |
| 11 | Market validation and paying customers | 5% |
| 12 | Marketing, documentation and support | 2% |
| | TOTAL | 100% |

Use these weights as a proposed internal progress tracker. Do not confuse weighted progress with actual commercial certification or market success.

# COMMERCIAL RELEASE GATES

GATE 1 — RELIABLE SCHEDULING FOUNDATION

- Arbitrary staffing configurations.
- Valid mathematical rotations.
- Multiple OJT sessions.
- Daily training targets.
- Instructor continuity.
- Equitable lunches and breaks.
- Independent validation.
- Reliable database retention.

GATE 2 — INTELLIGENT PROFESSIONAL PRODUCT

- Staffing shortage detection.
- Overtime recommendations.
- Live recalculation.
- Measured processing performance.
- Premium user experience.
- Universal facility profiles.
- Professional desktop installation.

GATE 3 — COMMERCIAL BETA

- Stable application.
- Appropriate security.
- Legal and ownership review.
- Customer documentation.
- Fictional demonstration facility.
- External beta feedback.
- Validated customer demand.
- Tested pricing.

GATE 4 — PROFESSIONAL COMMERCIAL LAUNCH

- Purchasable application.
- Secure payment processing.
- Licensing.
- Professional website.
- Customer support.
- Reliable updates.
- Initial paying customers.

GATE 5 — ENTERPRISE COMMERCIAL LAUNCH

- Multi-area architecture.
- Multi-user collaboration.
- Centralized databases.
- Organizational permissions.
- Enterprise security.
- Large-facility benchmarks.
- Enterprise licensing.
- Appropriate customer agreements.

# PERMANENT DEVELOPMENT DOCUMENTS

Create and maintain the following files inside the project:

- MASTER_CHECKLIST.md — all requirements and current statuses.
- DEVELOPMENT_LOG.md — changes made during each development session.
- ARCHITECTURE.md — architectural decisions and technical design.
- TEST_RESULTS.md — actual executed tests and results.
- BENCHMARKS.md — measured processing speeds and optimization quality.
- CHANGELOG.md — version-specific improvements and corrections.
- KNOWN_LIMITATIONS.md — outstanding defects and limitations.
- HANDOFF.md — exact instructions for continuing development.
- USER_GUIDE.md — customer-facing documentation.
- COMMERCIAL_ROADMAP.md — commercialization progress and launch requirements.

# REQUIRED DELIVERABLES FOR EVERY RELEASE

- **TESTED** — Complete application source code.
- **TESTED** — Downloadable application package.
- **TESTED** — Version-specific changelog.
- **TESTED** — Actual executed test results.
- **TESTED** — Actual performance benchmarks.
- **TESTED** — Database migration information.
- **TESTED** — Installation instructions.
- **TESTED** — Known limitations.
- **TESTED** — Updated master checklist.
- **TESTED** — Updated development handoff.
- **TESTED** — Comparison against the previous release.

# FINAL DEVELOPMENT INSTRUCTIONS

Begin by auditing RosterIQ v9.9.8 and establishing the actual status of every requirement.

Then immediately begin implementing the highest-priority deficiencies.

Do not spend the entire session returning another development plan.

Do not repeatedly request approval for routine technical decisions.

Do not sacrifice working functionality to introduce experimental features.

Do not hardcode specific staffing scenarios.

Do not claim successful implementation without integration and testing.

Do not fabricate files, test results, benchmarks or completed functionality.

Do not claim mathematical infeasibility merely because a solver timed out.

Do not silently relax mandatory operational constraints.

Use fictional personnel data exclusively.

Where external services, legal review, credentials, customer participation or agency authorization are required, identify those as external dependencies rather than claiming completion.

If the entire project cannot be completed in one session, deliver a verified working increment and document exactly where development should resume.

Prioritize a commercially viable Professional edition rather than delaying initial market entry until every enterprise feature is complete.

Maintain the master checklist throughout development and demonstrate measurable improvement with each release.

The ultimate goal is to create software that organizations are willing to purchase because it saves leaders time, improves staffing decisions, increases workforce development opportunities and helps leaders take better care of their employees.

RosterIQ should become a professional product, not remain an experimental scheduling prototype.

Build it accordingly.

BEGIN IMPLEMENTATION NOW.

See [Project Bulletproof](PROJECT-BULLETPROOF.md) for the v0.9.21 architecture, release checklist, verification and handoff.
