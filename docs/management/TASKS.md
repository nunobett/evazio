# Release tasks

- [ ] Complete the device and accessibility matrix in [Testing](../TESTING.md).
- [ ] Verify the [Pages deployment](../../README.md) once publication is authorised.
- [ ] Confirm a private security reporting channel.
- [ ] Review the [data](../SCHEDULES.md) before 2028 and check for updates before release.

## Accessibility before release — WCAG 2.2 AA (U1–U5)

Open checks, not confirmed failures. Record results in [Testing](../TESTING.md).

- [ ] Run axe-core in both languages on both tabs, expanded periods, installation dialogue, errors and dual-schedule view. Review all A and AA criteria manually.
- [ ] Check keyboard order, visible focus, Escape and focus return. Verify that rebuilding results each minute preserves focus and reading position (2.1.1, 2.4.3, 2.4.7, 2.4.11).
- [ ] Test VoiceOver on iOS, TalkBack on Android and a desktop screen reader. Verify period/time associations, tab names, language changes and status announcements. Ensure countdown ticks are silent and users can hide them (1.3.1, 2.2.2, 3.1.2, 4.1.2, 4.1.3).
- [ ] Inspect rendered contrast including the illustration, focus rings, forced colours and timeline. Verify the text list conveys the same changes without colour (1.4.1, 1.4.3, 1.4.11).
- [ ] Check both orientations, 320 CSS pixels, 400% zoom, text spacing and touch targets in browser and installed modes (1.3.4, 1.4.10, 1.4.12, 2.5.8).

- [ ] S4 — On EdgeHTML 14.14393 check startup, regional clocks, timer, saved settings after reopening, both languages, narrow layout and tab focus. Compare the active period with a modern device at the same instant.

- [ ] F5 — Check both Spotlight queries on existing and new iOS installations using the [test plan](../TESTING.md).
