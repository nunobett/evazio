# É Vazio? requirements

These FURPS+ requirements describe expected behaviour. “Must” marks a requirement and “prefer” marks a preference. The requirements come from the project owner. The countdown also appears in the original [project description](../README.md).

## F — Functionality

- **F1** Let users choose the tariff structure (two-period or three-period) and cycle (daily or weekly). Use both choices to select the applicable schedule. These terms describe billing periods, independent of electrical supply phases.
- **F2** Show the active tariff period and the date and time of the next off-peak start. When already off-peak, distinguish the end of the current window from the start of the following one. Show upcoming periods and a live countdown to the next change.
- **F3** Remember both selections across visits in the same browser. Let users change either selection and apply the new combination immediately.
- **F4** Support at least Portuguese (Portugal) and British English. Detect the browser’s preferred languages, current time and time zone. Use the best supported language and format dates and times according to browser preferences.

- **F5** Display WattNow in English and É Vazio? in Portuguese, including the browser title and accessible navigation name. Suggest the Home Screen name in the displayed language, including after a manual switch or a reload with saved preferences. Refresh the document once on a language change in online iOS Safari when preferences and tab state can be saved.

## U — Usability

- **U1** Make the current period and next off-peak start the two most prominent items on a simple, visually appealing screen. Use text labels so users can understand both without relying on colour.
- **U2** Adapt to mobile and desktop screens, orientation changes, browser zoom and adjusted text sizes. Keep both key items and the selection controls readable and usable in both languages.

- **U3** Follow the [WCAG 3 draft and WCAG 2.2 AA test baseline](TESTING.md). Support keyboard use, visible focus, screen readers and reflow. Let users hide the changing countdown.

- **U4** Keep tariff controls and forecasts on the default tab. Put schedules, sources and a concise bilingual change log on a separate keyboard-accessible More information tab.

- **U5** Display the region’s clock and time zone beside the location. Label device time when it differs. Use saturated traffic-light colours, with green for Vazio, yellow for Cheias and the same red for Fora de vazio and Ponta across cards, legends, timelines and rows. Colour the entire background of each period row by tariff and retain its name and start time as text. Only show the network notice when offline and identify cached schedules when available.

## R — Reliability

- **R1** Evaluate the current instant against the schedule’s local time zone. Display times in the browser’s time zone and label it when it differs. A user travelling abroad must see the same active period for the same contract and instant.
- **R2** Check each tariff and cycle combination immediately before and at transitions, including midnight, weekends, daylight saving changes and changes of schedule validity.
- **R3** If a schedule is missing or invalid, explain why the period is unavailable. If preferences cannot be saved, keep the current selection usable during the visit.

## P — Performance

- **P1** Update the period and countdown at each boundary without a page reload. Recalculate when the page becomes visible again so a suspended tab does not show an expired countdown.

## S — Supportability

- **S4** Detect capabilities at startup. Target EdgeHTML 14 for online tariff calculations, language and cycle selection, countdown and readable traffic-light rows. Preserve modern installation and offline support. Provide an ERSE link if startup fails.

- **S1** Support multiple browsers. Record the browser and device combinations tested for each release. Target current Safari on iOS, Chrome on Android and desktop Chrome, Edge, Safari and Firefox.
- **S2** Write all project documentation in British English. Follow FURPS+ throughout the documentation and refer to these identifiers when describing requirements. Use Mermaid or PlantUML for all diagrams embedded in or linked from Markdown.
- **S3** Make every fact or data item taken from an external website traceable to its source. Cite the publisher, page title, URL, access date and relevant section or table alongside the claim or via a source identifier. Link each sourced schedule to its evidence and record its applicable dates where available.

## + — Additional constraints

See [design, implementation and deployment constraints](CONSTRAINTS.md).

## Forecast presentation

- **F6** Recalculate all results on each selector change. Show both boundaries of the next off-peak window when available.
- **U6** Place time labels at actual tariff changes. Stagger nearby labels. Identify the current row without suggesting that the viewing time is a transition.
