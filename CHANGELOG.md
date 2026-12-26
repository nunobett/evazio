# Change log

## Unreleased

### 0.1.0-dev.13 — 26 December 2026

- Refresh installation metadata on language changes in iOS Safari while retaining the active tab and tariff settings.

### 0.1.0-dev.12 — 26 December 2026

- Synchronise the Apple title and manifest with the selected language at startup and after switching languages.

### 0.1.0-dev.11 — 26 December 2026

- Reverted the dual-name experiment from 0.1.0-dev.10. Restored É Vazio? for Portuguese installations and WattNow for English installations.

### 0.1.0-dev.9 — 26 December 2026

- Show the end of the next off-peak window when known.
- Align chart labels with tariff changes and mark the first row as current.

### 0.1.0-dev.8 — 26 December 2026

- Added a simpler browser view with the same tariff calculations, saved settings and regional schedules.
- Added Portuguese clock fallbacks and an ERSE link if the app cannot start.

### 0.1.0-dev.7 — 26 December 2026

- Display WattNow in English and É Vazio? in Portuguese. Suggest localised names for new Home Screen installations.

### 0.1.0-dev.6 — 26 December 2026

- Switched to saturated traffic-light colours with contrasting labels and timeline separators.

### 0.1.0-dev.5 — 26 December 2026

- Matched Fora de vazio to Ponta in red across the card, timeline, legend and list.
- Adopted ERSE English labels. The underlying schedules remain unchanged.

### 0.1.0-dev.4 — 26 December 2026

- Applied tariff colours to entire period rows while retaining text labels.
- Strengthened select borders and added automated palette contrast checks.

### 0.1.0-dev.3 — 26 December 2026

- Show the regional clock beside the supply location and explain device time when the zones differ.
- Highlight tariff periods with stronger colours and text labels.
- Show a cache notice only when offline.

### 0.1.0-dev.2 — 26 December 2026

- Moved schedules, the 2027 changeover explanation and ERSE sources to **More information**.
- Added bilingual release notes and a link to this log. Use the arrow keys, Home or End to switch tabs.

- Fixed the version consistency test so the cache suite runs again.

### 0.1.0-dev.1 — 26 December 2026

- Adopted [Semantic Versioning](docs/VERSIONING.md) and displayed the version in the footer.
- Linked offline cache updates to the application version.

### Initial implementation — 26 December 2026

- Added current tariff, countdown and 24-hour forecast for two- and three-period contracts.
- Covered mainland Portugal, Madeira and the Azores, including the phased 2027 mainland transition.
- Added Portuguese and British English, saved selections and offline PWA support.
