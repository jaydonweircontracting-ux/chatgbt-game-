# Game Ecosystem Recovery Archive

**Archive version:** 0.1  
**Prepared:** 2026-12-29  
**Canonical home:** `jaydonweircontracting-ux/chatgbt-game-`  
**Purpose:** Consolidate recoverable project conversations, repository evidence, code inventories, prompts, builds, tests, assets, architecture, migrations, unfinished work and known bugs.

## Evidence labels

- **VERIFIED IN SOURCE** — inspected in a current repository file or commit diff.
- **RECORDED IN HISTORY** — present in recovered project-conversation summaries or durable project logs, but not independently verified against the current source.
- **PROMPT / PLAN** — requested or designed; not evidence of implementation.
- **UNVERIFIED** — evidence is missing or contradictory.
- **SUPERSEDED** — a later source or decision replaces the earlier direction.

Do not upgrade a status without a source file, commit, test result or deployment record.

## Archive contents

- [Source code and module inventory](SOURCE_CODE_INVENTORY.md)
- [Build and commit history](BUILD_HISTORY.md)
- [NPC prompt and development instruction library](PROMPT_LIBRARY.md)
- [Long Run / NPC Behavior V2 migration audit](MIGRATION_AUDIT.md)
- [Tests, assets, architecture, schemas and unresolved work](SYSTEMS_TESTS_ASSETS.md)

## Source repositories

- [Adventure](https://github.com/jaydonweircontracting-ux/Adventure-game-)
- [Adventure demo V2](https://github.com/jaydonweircontracting-ux/adventure-game-demo-v2-)
- [Muse Bridge](https://github.com/jaydonweircontracting-ux/muse-bridge)
- [AI Game Creation Brain / Development Tool](https://github.com/jaydonweircontracting-ux/Ai-game-creation-brain-development-tool)
- [New 2D Game](https://github.com/jaydonweircontracting-ux/New-2d-game-)
- [Hollowvale](https://github.com/jaydonweircontracting-ux/hollowvale)
- [The Long Run / AI Development Studio repository](https://github.com/jaydonweircontracting-ux/2d-game-)
- [NPC Behavior](https://github.com/jaydonweircontracting-ux/-ai-development-npc-behavior-)
- [Master Living World](https://github.com/jaydonweircontracting-ux/chatgbt-game-)
- [NPC Behavior V2](https://github.com/jaydonweircontracting-ux/npc-behavior-v2-)

## Important scope limitation

This is the first evidence-backed archive pass, not a claim that every historical chat transcript or every code block ever generated has been recovered. Conversation retrieval returns some summaries rather than verbatim original messages. Repository code and commit diffs are the source of truth for code. Missing historical text is marked as a gap, never reconstructed and represented as a verbatim quote.

## Current high-confidence findings

1. Adventure has an auto-generated code index documenting **89 TypeScript/TSX modules** and an approximately **9,000-line App.tsx** as of 2026-10-12. See the exact source index linked in SOURCE_CODE_INVENTORY.
2. NPC Behavior V2 is currently a single-file browser game in `index.html`; the inspected source identifies itself as **BUILD #0785**. Its latest inspected commit is `45cae82a20f67c68f679f6f112619e368a6a7aac`.
3. The Long Run repository's current root `index.html` is an **AI Development Studio** page. It states that a **41 MB Long Run snapshot tarball was preserved on 2026-12-27 and repository history was untouched**. The tarball's exact path/content has not yet been independently inspected.
4. The current NPC Behavior V2 source contains explicit comments identifying ported Long Run systems, including `src/industry.ts`. This is evidence of at least some code lineage, but not a complete file-by-file migration manifest.
5. The Master Living World repo has a dependency-free `index.html` prototype, architecture/design/roadmap/test documents, and Node built-in tests in `test/game.test.cjs`.
6. The master repo's current known commit `6a97f61452d0fcde4222cbb6a5c5dae54871111d` has a completed successful GitHub Pages workflow run **#32**. The workflow success alone does not prove every gameplay acceptance test passed or that every feature is complete.

## Next archival rule

When adding more recovered material, record: exact date/conversation reference if available, repository, path, commit SHA, build number, test command/result, deployment run, and evidence label.