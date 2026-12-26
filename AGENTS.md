# Working on É Vazio?

Read [status](docs/management/STATUS.md) before starting. Until the owner
authorises implementation, limit changes to documentation and guidance.
Read the relevant files and any applicable directory instructions first.

For every instruction, update the affected documents in the same task,
even when the only change is a new instruction. Create missing documents
when needed. Keep each fact in its primary file and link to it elsewhere.
Distinguish proposals, accepted decisions and completed work.

| Location | Purpose |
| --- | --- |
| README.md | Project summary, usage and public hosting |
| CHANGELOG.md, CONTRIBUTING.md, SECURITY.md, LICENSE.md | Changes, contributions, reporting and licence scope |
| docs/CONTEXT.md, docs/GLOSSARY.md | User needs and terminology |
| docs/REQUIREMENTS.md, docs/CONSTRAINTS.md | FURPS requirements and additional constraints |
| docs/ARCHITECTURE.md, docs/decisions/ADR-NNNN-topic.md | Design and numbered decision records |
| docs/TESTING.md | Verification linked to requirement IDs |
| docs/management/ROADMAP.md, STATUS.md and TASKS.md in the same directory | Direction, current position and outstanding work |
| .agents/skills/code-review/SKILL.md | Review procedure |
| src/AGENTS.md, tests/AGENTS.md | Directory-specific instructions |

Follow S2 and S3 in [requirements](docs/REQUIREMENTS.md). Use British
English, FURPS+ identifiers and Mermaid or PlantUML diagrams. Record web
sources when collecting information. Verify links, consistency and scope
before finishing. Leave unrelated files alone.

## Versioning

Follow [Semantic Versioning](docs/VERSIONING.md). For changes to cached
files, update VERSION, the footer, the service worker cache key and the
change log together. Run all Node tests before committing. After changing application modules, regenerate the classic script and check it as described in README.md.
