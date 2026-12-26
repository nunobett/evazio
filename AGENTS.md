# Working on É Vazio?

## Keep project guidance current

For every user instruction, identify which project files it affects. Update
those files as part of the same task, even when the instruction itself is
the only change. Create a missing file when there is relevant information
to record. Leave unrelated files alone.

| File | Question | What to record |
| --- | --- | --- |
| `AGENTS.md` | How must the AI work? | Standing instructions and working practices |
| `README.md` | What is this project? | Purpose, features and usage |
| `CONTEXT.md` | Why does it exist? | User needs, motivation and background |
| `CONSTRAINTS.md` | What must always be respected? | Enduring requirements and limits |
| `ARCHITECTURE.md` | How is it designed? | Components, interfaces and data flow |
| `DECISIONS.md` | Why was it designed this way? | Decisions, rationale and trade-offs |
| `STATUS.md` | Where did we leave off? | Current progress, open issues and next steps |

Read the relevant files before making changes. Keep each fact in its
primary file and link to it where useful. Distinguish proposals from
decisions and planned work from completed work. Before finishing, check
that the affected files agree with the instruction and the actual project state.

## Documentation standards

Follow [S2 and S3](CONSTRAINTS.md) for every change.
Write in British English, organise requirements by FURPS+ and use their
identifiers in related documentation. Use Mermaid or PlantUML for diagrams.
Record web sources when gathering information so individual claims and
schedule entries can be traced back to their evidence.

Check [STATUS.md](STATUS.md) for the authorised scope before starting work.
