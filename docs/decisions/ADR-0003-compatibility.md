# ADR-0003 — One source for two browser paths

Accepted on 26 December 2026 for S4. Older engines can reject module syntax
before application-level feature checks run. Use a classic bootstrap and
commit an ES5 build so GitHub Pages can still publish from the root.
The cost is a regeneration step and a second browser test path.
Use the same engine, translations and schedule data. Keep the static ERSE
link available if baseline APIs are missing. Review the Portuguese fallback
clock before extending coverage to another country or changing summer-time rules.
