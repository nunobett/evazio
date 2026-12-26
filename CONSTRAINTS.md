# É Vazio? requirements and constraints

These FURPS+ requirements describe planned behaviour. “Must” marks a requirement and “prefer” marks a preference. The requirements come from the project owner. The countdown also appears in the original [project description](README.md).

## F — Functionality

- **F1** Let users choose the tariff structure (two-period or three-period) and cycle (daily or weekly). Use both choices to select the applicable schedule. These terms describe billing periods, independent of electrical supply phases.
- **F2** Show the active tariff period and the date and time of the next off-peak start. When already off-peak, distinguish the end of the current window from the start of the following one. Show upcoming periods and a live countdown to the next change.
- **F3** Remember both selections across visits in the same browser. Let users change either selection and apply the new combination immediately.
- **F4** Support at least Portuguese (Portugal) and British English. Detect the browser’s preferred languages, current time and time zone. Use the best supported language and format dates and times according to browser preferences.

## U — Usability

- **U1** Make the current period and next off-peak start the two most prominent items on a simple, visually appealing screen. Use text labels so users can understand both without relying on colour.
- **U2** Adapt to mobile and desktop screens, orientation changes, browser zoom and adjusted text sizes. Keep both key items and the selection controls readable and usable in both languages.

## R — Reliability

- **R1** Evaluate the current instant against the schedule’s local time zone. Display times in the browser’s time zone and label it when it differs. A user travelling abroad must see the same active period for the same contract and instant.
- **R2** Check each tariff and cycle combination immediately before and at transitions, including midnight, weekends, daylight saving changes and changes of schedule validity.
- **R3** If a schedule is missing or invalid, explain why the period is unavailable. If preferences cannot be saved, keep the current selection usable during the visit.

## P — Performance

- **P1** Update the period and countdown at each boundary without a page reload. Recalculate when the page becomes visible again so a suspended tab does not show an expired countdown.

## S — Supportability

- **S1** Support multiple browsers. Record the browser and device combinations tested for each release. The target browser versions remain open.
- **S2** Write all project documentation in British English. Follow FURPS+ throughout the documentation and refer to these identifiers when describing requirements. Use Mermaid or PlantUML for all diagrams embedded in or linked from Markdown.
- **S3** Make every fact or data item taken from an external website traceable to its source. Cite the publisher, page title, URL, access date and relevant section or table alongside the claim or via a source identifier. Link each sourced schedule to its evidence and record its applicable dates where available.

## + — Design, implementation and deployment constraints

- **+1** Deliver a web application using only HTML, CSS and JavaScript. Prefer a Progressive Web App (PWA). Installation and offline behaviour remain to be defined.
- **+2** Keep the main application data, including tariff structures, cycles and schedules, in a JSON file. Schedule updates must be possible without editing the calculation logic.
- **+3** Publish the application as a public GitHub Pages site once authorised. Include reproducible hosting instructions in the [README](README.md), covering the publishing source, configuration and verification of the public URL.
