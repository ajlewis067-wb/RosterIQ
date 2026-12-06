# Changelog

## v0.9.9.9
- Validate file and snapshot restores before replacing the active or persisted workspace.
- Show employee and shift-template counts and whether a recognized rotation will be restored before asking for confirmation.
- Keep a bounded rollback history and preserve recognized rotations that pass the configured audit.
- Test two-person holdovers alongside individual whole-hour extensions and show the resulting recommendation in Operations.
- Check holdover scenarios for a proven duty/relief gap as well as an interval qualification gap.

Compared with v0.9.9.8, the documented malformed backup leaves existing data intact, and a two-person closing shortage can receive a combined candidate when the bounded search finds a fully checked rotation.

## 0.9.21 development beta

- Add certified simultaneous qualification deficits and a supervisor-facing rotation summary.
- Recheck separate call-in windows together and prefer a lower-hour verified repair when found.
- Add Rapid, Balanced and Deep modes with identical mandatory checks.
- Reject blocked events recorded as recovery.
- Add a GitHub Actions workflow, fictional exhaustive matching checks, and focused integration regressions.
