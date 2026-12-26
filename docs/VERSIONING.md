# Semantic Versioning

[VERSION](../VERSION) contains the authoritative application version without
a leading v. The initial development build is 0.1.0-dev.1. The public interface
comprises the documented schedule JSON fields and their meanings, supported
tariff selections and the behaviour of saved preferences across upgrades.
Individual schedule times and legal validity dates are data values.

## Choosing the next version

After 1.0.0, use the highest applicable change in MAJOR.MINOR.PATCH.

| Change | Increment | Example from 1.2.3 |
| --- | --- | --- |
| Incompatible change such as removing a required JSON field | Major | 2.0.0 |
| Compatible feature or public deprecation | Minor | 1.3.0 |
| Compatible correction such as fixing a tariff interval | Patch | 1.2.4 |

During initial development, increment the minor version for new features
or breaking changes and the patch version for compatible fixes. Document
breaking changes explicitly. Reserve 1.0.0 for the first stable public interface.

## Version checklist

1. Advance the pre-release suffix for each build of a target, for example
   0.1.0-dev.2, then 0.1.0-rc.1, then 0.1.0. Build metadata does not change precedence.
2. When cached files or schedules change, update VERSION, the version in
   index.html and the cache key in sw.js together. Documentation alone
   does not need a new build.
3. Record changes under Unreleased in CHANGELOG.md. Run
   `node tests/cache.mjs` and `node tests/time.mjs`.
4. At release, move the entries under a dated version heading and tag
   the corresponding commit with v followed by the version. Keep issued
   releases immutable.

Source for +5 — [Semantic Versioning 2.0.0](https://semver.org/), SemVer
project, specification rules 1–11 and FAQ on initial development, accessed
26 December 2026. The pre-1.0 increments and cache workflow are project conventions.
