# É Vazio? / WattNow

Check the current electricity tariff period and the next off-peak window in Portugal.
Open in a browser, choose the supply region, tariff and cycle from your bill, then
expand the next 24 hours for a text alternative to the chart. The initial example
is mainland Portugal, two periods and a daily cycle. Check these settings before use.
The device clock supplies the instant. Your browser's time zone determines the display.

## Versioning

See the [current version](VERSION), [SemVer policy](docs/VERSIONING.md) and [change log](CHANGELOG.md).

Open **More information** for the schedule data, ERSE references and recent changes. Use Left/Right, Home or End when a tab has focus.

## Run locally

From the repository root run `python3 -m http.server 8080 --bind 127.0.0.1`
and visit http://localhost:8080/. No build step or runtime dependencies are required.
Opening index.html directly from disk will not load the modules and data.

## Publish on GitHub Pages

1. Confirm the [release checks](docs/TESTING.md). Follow the [version checklist](docs/VERSIONING.md) for updated assets or tariff data.
2. On GitHub, open the repository's **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select **main**, choose **/ (root)** and save. This makes the site public.
5. Check the Pages deployment in Actions. Once successful, open
   https://nunobett.github.io/evazio/ over HTTPS. Confirm that the schedule,
   manifest and service worker load under /evazio/ and reload offline.
   The address is the intended destination. Deployment is unverified.

## Installation names

The interface follows the selected language. New installations use the first supported browser language, with English as the fallback. The launcher may retain an existing name. Both names share one application ID and the same schedules.

## Install optionally

- iPhone or iPad in Safari — Share → Add to Home Screen. Enable Open as Web App if offered.
- Android in Chrome — open the menu and choose Add to Home screen or Install app.
- Open online first and let the first load finish. Keep the site data
  to retain offline access. After updates, close all app windows and tabs and
  reopen online to allow the new cache to take over.

See [requirements](docs/REQUIREMENTS.md), [status](docs/management/STATUS.md),
[technical references](docs/TESTING.md) and [architecture](docs/ARCHITECTURE.md).

## Electricity schedules

[Portuguese BTN data](data/PT/schedules.json) covers mainland Portugal, the Azores and Madeira. See [validity and source notes](docs/SCHEDULES.md) for the 2027 transition.

## Licences

See the [licence guide](LICENSE.md) for the scope of each licence.

- **Source code**, including code examples in the documentation, is licensed
  under the [GNU Affero General Public License v3.0](LICENSE-AGPL.md).
- **Original documentation**, including this README, **diagrams and illustrations**
  are licensed under [Creative Commons Attribution-ShareAlike 4.0 International](LICENSE-CC-BY-SA.md)
  unless otherwise indicated.

The Creative Commons licence excludes the project name, logo and branding.
Third-party materials remain subject to their own terms.
