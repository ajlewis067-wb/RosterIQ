# RosterIQ 0.9.18 web beta

This is a scheduling workflow beta for restaurants, retail, warehouses, manufacturing, and custom workplaces. Starter rosters are fictional. Each of the four sample schedules has six employees across two staffing waves and three workstations. The Custom template starts with an empty roster and two editable stations.

## For the beta organizer

- Extract the ZIP. Upload the **web** folder (the one that directly contains index.html) to a separate HTTPS test deployment. Share its URL. Keep real employee files out of the deployed folder.
- For desktop testing without hosting, send the ZIP and ask testers to open web/index.html after extraction.
- Template loading replaces the open workspace after a confirmation. Back up any existing workspace first using Setup → Backup & recovery. Using a separate beta address also keeps the test workspace apart from an existing deployment.
- The web beta has no account, payment, shared roster sync, or automatic feedback collection. Collect feedback in an existing channel you choose.
- The ZIP is a static web package. App Store distribution needs an Apple-platform build, signing, and App Store Connect submission. TestFlight is the Apple route for distributing a native beta.

## Message to copy and send

Could you take ten minutes to try RosterIQ? Open the beta link, pick the closest fictional workplace on Home, and confirm that you want to load it.

1. Click Generate rotation on the Rotation workspace.
2. Under On shift, remove B3 from the second staffing wave and generate again.
3. Tell me whether you could find the uncovered station, its time, and the relief suggestion. Try the same flow on your phone if that is where you would normally use it.

Please send me your device and browser, which workplace you tested, where you got stuck, and what you would do differently in a real shift. If you can, include how long it took and whether you would try it again with your own workflow. Use fictional data only.

## Known boundaries

The templates configure positions and rosters for the shared scheduling engine. They do not encode industry-specific labor law, payroll or credentialing policies. This beta tests small teams, not multi-location capacity. The solver is bounded and a checked result can still contain explicitly identified vacancies. Browser rendering, mobile installation and offline reopening have not been verified on a real device in this release.
