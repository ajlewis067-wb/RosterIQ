# RosterIQ v0.9.13

Extract into a new folder and open index.html. Existing saved workspaces can be exported and imported using the same format.

Rotation and Grid views show a Breaks column immediately after HC, or after the last position in a workspace without HC. It shows the employee IDs marked as on break for that interval. Work activities such as meetings, standby, paperwork and OJT debrief do not appear as breaks. When break staff change, the compressed rotation view starts a new row even if position assignments stay the same.

This release changes how recorded breaks are displayed. The scheduling policy is unchanged. Automated tests cover column ordering, break classification, and compressed intervals. Browser and print layout were not verified.
