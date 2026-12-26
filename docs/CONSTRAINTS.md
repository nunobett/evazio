# FURPS+ constraints

These supplement the [functional and quality requirements](REQUIREMENTS.md).

## + — Design, implementation and deployment constraints

- **+1** Deliver a web application using only HTML, CSS and JavaScript. Support normal browser use and optional installation as a Progressive Web App on iOS and Android. Cache the shell and schedules for offline use after initial loading.
- **+2** Keep the main application data, including tariff structures, cycles and schedules, in a JSON file. Schedule updates must be possible without editing the calculation logic.
- **+3** Publish the application as a public GitHub Pages site once authorised. Include reproducible hosting instructions in the [README](../README.md), covering the publishing source, configuration and verification of the public URL.
- **+4** Keep [schedule datasets](SCHEDULES.md) separate by country code. Record regional time zones, validity, changeover conditions and sources for each version. Preserve previous versions when schedules change.
- **+5** Apply [Semantic Versioning 2.0.0](VERSIONING.md) to application releases. Keep tariff validity dates independent of software versions.
