# Browser application

```mermaid
flowchart TD
  A[Regional JSON] --> B[Schedule engine]
  C[Device instant] --> B
  D[Supply and tariff choices] --> B
  B --> E[Localised forecast]
  F[Language and display time zone] --> E
  G[Service worker cache] --> A
```

[ADR-0001](decisions/ADR-0001-architecture.md) covers the static shell and
[ADR-0002](decisions/ADR-0002-database.md) covers persistence.

The engine looks up each instant in the supply zone. Portuguese seasonal
profiles use standard offsets of zero hours for Lisbon and Madeira and
minus one hour for the Azores. Weekly island profiles use calendar months.
The forecast walks absolute quarter-hours, the finest boundary in the
validated [dataset](SCHEDULES.md), combining equal adjacent tariff bands.
Review offset assumptions and sampling resolution before adding a country.
Forecasts stop at unsupported validity boundaries. The interface refreshes
each minute and after resuming. Countdown ticks do not enter the status region.

## S4 — Progressive enhancement

The startup check selects one script per page. The classic script is
generated from the same three modules as the modern app. Both use the
same JSON request and storage key. Only the modern path registers the worker.
[ADR-0003](decisions/ADR-0003-compatibility.md) records the trade-off.
