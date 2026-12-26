# Verification

Run `node tests/time.mjs` and `node tests/cache.mjs` from the repository root with Node.js 18 or newer.

On 26 December 2026 the engine passed 788 interval-edge assertions per run
in the host zone, Asia/Tokyo and Atlantic/Azores. Cases included the Lisbon
clock changes, expiry, a merged weekend and the 2027 changeover. An in-memory
service worker simulation checked 13 assets, manifest sizes and cache isolation.
A separate mock DOM smoke check exercised 24 combinations and the comparison view.
These checks do not establish browser compatibility or accessibility conformance.

## Traffic-light palette — 0.1.0-dev.6

The declared contrast ratios for text on green, yellow and red are 5.02:1,
13.71:1 and 4.83:1. Black separators have at least 4.19:1 against every band.
Run `node tests/contrast.mjs` to check the palette and the card and row rules.

## Palette checks — 0.1.0-dev.5

The timeline now shares the row colours. Test contrast against dark separators and the outline against white. Check that both Peak classes share one colour.

## Accessibility checks — 0.1.0-dev.4

Run `node tests/contrast.mjs` to check the declared solid colours against
WCAG 2.2 criteria 1.4.3 and 1.4.11 (W3C reference below). Text on green,
amber and pink measured 11.11:1, 9.24:1 and 8.01:1 respectively. Timeline
segments against white measured at least 4.04:1. Select borders against
the page measured 4.32:1. A simulated DOM check at 14:00 UTC on 26 December
2026 with Europe/Lisbon, mainland daily schedules, both languages and both
tariffs found all four band classes with text and timestamps. These are
source-level checks only. See [remaining tests](management/TASKS.md).

## Localised names (F5)

Run `node tests/names.mjs` to check the metadata selection and shared identity.
Verify new installations on iOS Safari and Android Chrome with English and
Portuguese preferences. Check the proposed name and installed label separately.
Switch the interface language and verify the title, header, tab group and footer.
Reference — MDN, [Localize an app manifest](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/How_to/Localize_an_app_manifest), localisable members and language fallback, accessed 26 December 2026.

## Release matrix — pending

Record exact OS and browser versions, results and any defects for iOS Safari
and Android Chrome in browser and installed modes, plus desktop Chrome, Firefox,
Edge and Safari. Test first install, offline relaunch, update with multiple tabs,
blocked storage and resuming after midnight. Compare the source tables to the
rendered times on each side of the changeover.

For U3, use the WCAG 3 Working Draft as guidance and WCAG 2.2 AA as the
testable baseline. Check keyboard navigation and focus return, contrast,
320 CSS pixels, zoom up to 400%, text spacing, landscape and forced colours.
Check VoiceOver and TalkBack reading order, changes announced once, a silent
timer, countdown hiding, language changes and the text alternative to the graph.
Run an automated audit alongside manual checks. No conformance claim is made.

| IDs | Check | Expected outcome |
| --- | --- | --- |
| F1–F3 | Select each structure and cycle, change it and revisit | Current and next periods match the last choice |
| F4, R1 | Compare Portuguese and British English browsers in different time zones at one instant | Localised times represent the same tariff window |
| U1–U2, S1 | Resize, rotate and zoom in supported browsers | Key times and labels remain readable without relying on colour |
| R2, P1 | Cross a schedule boundary with the tab active and suspended | The current period and countdown reflect the new instant on display |
| R3 | Disable storage or supply missing schedule data | Selection remains usable or the missing schedule is explained |
| S2–S3 | Review documentation and sourced data | Each external claim can be traced to its evidence |

## Technical references

All accessed 26 December 2026.

- W3C, [WCAG 3.0](https://www.w3.org/TR/wcag-3.0/), status of this document and guidelines.
- W3C, [WCAG 2.2](https://www.w3.org/TR/WCAG22/), guidelines 1.4, 2.1, 2.2, 2.4 and 4.1.
- GitHub Docs, [Configuring a publishing source for your GitHub Pages site](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site), publishing from a branch.
- MDN, [Making PWAs installable](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Making_PWAs_installable), manifest and hosting requirements.
- Apple, [Turn a website into an app in Safari on iPhone](https://support.apple.com/guide/iphone/open-as-web-app-iphea86e5236/27/ios/27), Home Screen steps.
- Google Chrome Help, [Use web apps](https://support.google.com/chrome/answer/9658361?co=GENIE.Platform%3DAndroid&hl=en), Android installation.

## S4 — 0.1.0-dev.8

Run node tests/legacy.mjs to compare the three Portuguese clocks hourly
through 2026 and 2027, then repeat the boundary suite without Intl.
On 26 December 2026 all 52,560 comparisons and both sets of 788 edges passed.
The fallback uses 01:00 UTC on the last Sundays of March and October.
Source accessed 26 December 2026 — European Parliament and Council,
[Directive 2000/84/EC](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32000L0084),
Articles 2 and 3. The static fallback links to ERSE,
[Mapa dos períodos horários](https://www.erse.pt/simuladores/mapa-dos-periodos-horarios/),
tariff selector, accessed 26 December 2026.

Chromium 131, Europe/Lisbon, 26 December 2026 at 14:00 UTC, 320 CSS pixels.
Both paths passed 24 combinations each across all languages, regions,
tariffs and cycles. Repeat with Intl, Object.fromEntries and Array.prototype.at
disabled before navigation. Check saved region and hidden timer on reload.
The modern view also reloaded offline. This simulation does not verify EdgeHTML.

## F6 and U6 — 0.1.0-dev.9

At 19:41:43 Lisbon time on 26 December 2026, switch mainland tri-hourly from daily to weekly and back. Both windows start at 22:00. Daily ends on Sunday at 08:00 and weekly on Monday at 07:00. Repeat on Monday 28 December. The weekly start moves to midnight on Tuesday. Both cases are in tests/time.mjs.
In both Chromium paths at 320 CSS pixels, compare chart ticks with row timestamps and check that labels do not overlap across all 24 combinations.

## F5 — Dual names

Run node tests/names.mjs for the full names, descriptions, localised short names and Apple titles. On iOS record the version, installation language and icon caption. Search separately for each name before and after updating an existing installation, then on fresh installations in each language. Count only results launching the installed app.
