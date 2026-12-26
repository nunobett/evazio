# FURPS+ constraints

These supplement the [functional and quality requirements](REQUIREMENTS.md).

## + — Design, implementation and deployment constraints

- **+1** Deliver a web application using only HTML, CSS and JavaScript. Prefer a Progressive Web App (PWA). Installation and offline behaviour remain to be defined.
- **+2** Keep the main application data, including tariff structures, cycles and schedules, in a JSON file. Schedule updates must be possible without editing the calculation logic.
- **+3** Publish the application as a public GitHub Pages site once authorised. Include reproducible hosting instructions in the [README](../README.md), covering the publishing source, configuration and verification of the public URL.
- **+4** Keep [schedule datasets](SCHEDULES.md) separate by country code. Record regional time zones, validity, changeover conditions and sources for each version. Preserve previous versions when schedules change.
