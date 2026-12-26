# Electricity schedule data

[Portugal (PT)](../data/PT/schedules.json) covers standard two- and three-period BTN schedules. It excludes prices, bespoke supplier offers and other supply classes. Each country has its own data directory and source register. Source keys in each record refer to the register in the same file.

## Selecting a period (F1, F2, R1–R3)

1. Select the supply country and region independently of the browser language or location. Use the record’s time zone. The coverage starts on 1 January 2026, without claiming that the rules first appeared then.
2. Apply the validity interval, including its start and excluding its end. Each interval in a day inherits the enclosing schedule’s country, region, validity, evidence, cycle, season and day group. Annual island boundaries limit verified coverage. A null end means no published end in the cited rule. Review the data before 2028.
3. For mainland BTN, the old schedule ends at the same meter event that starts the revised schedule. Between 1 July and 31 December 2027 inclusive, ask for confirmation if the meter status is unknown. Show both possibilities labelled clearly until confirmed. The deadline is not an individual activation date. Check supplier terms for multi-year contracts. See sources change, annual27, correction and overview. The April change for other supply classes is outside this dataset.
4. Use local standard time for winter and local daylight saving time for summer. For island weekly cycles use the named inclusive month ranges instead. Use the actual weekday for BTN, including on public holidays. Daily profiles apply every day.
5. Read local times as start-inclusive and end-exclusive. 24:00 means the following midnight. Combine normal and super off-peak into offPeak. Use tariffMappings to collapse shoulder and peak for two-period contracts. Merge adjacent equal mapped bands across midnight and boundaries when finding the next change. Do not extrapolate beyond verified coverage when an end is specified.

## Checks

All 47 stored day profiles cover a complete nominal day with no gaps or overlaps. Daily profiles have 10 off-peak clock hours per day and weekly profiles have 76 per standard week. Elapsed hours can differ during clock changes. The 2027 island records retain the 2026 times under separate annual references.
