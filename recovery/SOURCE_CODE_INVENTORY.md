# Source Code Inventory

Prepared 2026-12-29. This inventory distinguishes inspected source from historical references.

## 1. Adventure — `Adventure-game-`

**VERIFIED IN SOURCE**

- Generated index: [`docs/CODE_INDEX.md`](https://github.com/jaydonweircontracting-ux/Adventure-game-/blob/main/docs/CODE_INDEX.md)
- Generator: `scripts/gen-code-index.mjs`
- Index last generated: 2026-10-12
- Indexed modules: **89**
- Main app: `App.tsx`, approximately **9,000 lines**
- Main app test hook: `window.__gameTest` (testmode=1 only)
- Real-game test documentation: `tests/real-game/README.md`
- Recovery protocol: [`docs/RECOVERY_PROTOCOL.md`](https://github.com/jaydonweircontracting-ux/Adventure-game-/blob/main/docs/RECOVERY_PROTOCOL.md)
- Consistency auditor: `scripts/consistency-audit.mjs`
- Rat sprite reference: `public/mobs/rat_sheet.png`

The generated index is the exact 89-module inventory and should be treated as authoritative for that indexed revision. It includes (not exhaustive): `ai.ts`, `animation.ts`, `behaviors.ts`, `bosses.ts`, `civilization.ts`, `combat.ts`, `dialogue.ts`, `ecoHistory.ts`, `ecoQuests.ts`, `ecoSave.ts`, `ecosystem.ts`, `elevation.ts`, `examine.ts`, `examineGen.ts`, `fieldCamera.ts`, `fieldCollision.ts`, `foodWeb.ts`, `gameplayAgent.ts`, `housing.ts`, `items.ts`, `landmarks.ts`, `landscape.ts`, `migration.ts`, `npcKnowledge.ts`, `npcNavigation.ts`, `persistence.ts`, `populations.ts`, `quests.ts`, `resources.ts`, `seasons.ts`, `simLod.ts`, `spatialHash.ts`, `townsfolk.ts`, `traits.ts`, `villageLife.ts`, `wfc.ts`, `wfcWorld.ts`, `worldCore.ts`, `worldEditor.ts`, and `worldMap.ts`.

The index also records module purposes, key exports and a coarse test-reference column. A module marked “tested” in this index means the index generator found references; it is not by itself proof that the full system passes behavioural tests.

## 2. NPC Behavior V2 — `npc-behavior-v2-`

**VERIFIED IN SOURCE**

- Main source: [`index.html`](https://github.com/jaydonweircontracting-ux/npc-behavior-v2-/blob/main/index.html)
- Current visible build marker: `BUILD #0785`
- Current inspected file blob: `929293cbae8ca7a07f27e01b1ff6e9364f813e9a`
- Latest inspected build commit: `45cae82a20f67c68f679f6f112619e368a6a7aac`
- Architecture: large single-file HTML/CSS/JavaScript application; no separate TS module inventory was confirmed in this repository's current main source.
- Build marker is also assigned to `window.__AG_BUILD`.
- Existing source identifiers recovered from code/conversation: `people`, `convos[]`, `socialTickOne()`, `conversationUrgency()`, `ensureBrain()`, `ensureMind()`, `brainTick()`, `mindTick()`, `internalThought()`, `dream()`, `remember()`, `pairTalkMemory()`, `recordSpoken()`, `think()`, `discover()`, `relationships`, `personById()`, `chronicleEvent()`, `societyTick()`, `knowledgeTick()`, `furnaceTick()`, `farmTick()`, `affectionTick()`, `constructionStep()`, `extractOre()`, `fellTree()`.
- The source includes explicit comments for Long Run-derived systems, including `// ===== The Long Run industry, ported (src/industry.ts) =====`.

These names are confirmed source references or recovered identifiers, not a complete function index. A complete inventory still requires parsing the entire current file and historical revisions.

## 3. The Long Run / AI Development Studio — `2d-game-`

**VERIFIED IN SOURCE**

- Current root page: [`index.html`](https://github.com/jaydonweircontracting-ux/2d-game-/blob/main/index.html)
- The current root page is an AI Development Studio dashboard, not the original Long Run simulation UI.
- It describes a preserved **41 MB tarball snapshot dated 2026-12-27** and says repository history was left untouched.
- It lists workforce roles: Lead Architect, World Scientist, NPC Intelligence, Civilization Designer, Gameplay Designer, Lead Programmer, QA Tester, Performance Engineer, Research Scientist.
- It links to NPC Behavior V2 and Adventure.
- Exact tarball path, checksum, contents and file-level source inventory remain **UNVERIFIED**.

Current V2 source comments give at least one explicit original module lineage: `src/industry.ts` → inline ported industry/furnace/smelting code in V2. Other source comments should be catalogued by a full-file scan.

## 4. Master Living World — `chatgbt-game-`

**VERIFIED IN SOURCE**

- Main game: [`index.html`](https://github.com/jaydonweircontracting-ux/chatgbt-game-/blob/main/index.html)
- Dependency-free browser prototype with one inline script.
- Tests: [`test/game.test.cjs`](https://github.com/jaydonweircontracting-ux/chatgbt-game-/blob/main/test/game.test.cjs)
- Architecture: [`ARCHITECTURE.md`](https://github.com/jaydonweircontracting-ux/chatgbt-game-/blob/main/ARCHITECTURE.md)
- Design: [`GAME_DESIGN.md`](https://github.com/jaydonweircontracting-ux/chatgbt-game-/blob/main/GAME_DESIGN.md)
- Roadmap: [`ROADMAP.md`](https://github.com/jaydonweircontracting-ux/chatgbt-game-/blob/main/ROADMAP.md)
- Progress: [`PROGRESS_LOG.md`](https://github.com/jaydonweircontracting-ux/chatgbt-game-/blob/main/PROGRESS_LOG.md)
- Status: [`PROJECT_STATUS.md`](https://github.com/jaydonweircontracting-ux/chatgbt-game-/blob/main/PROJECT_STATUS.md)
- Test plan: [`TEST_PLAN.md`](https://github.com/jaydonweircontracting-ux/chatgbt-game-/blob/main/TEST_PLAN.md)
- Workflow: [`DEVELOPMENT_WORKFLOW.md`](https://github.com/jaydonweircontracting-ux/chatgbt-game-/blob/main/DEVELOPMENT_WORKFLOW.md)

The current test harness extracts the single inline script, executes it in a Node VM with a lightweight DOM/canvas/localStorage fixture, and exposes `window.__LIVING_WORLD_TEST__`.

## 5. Other repositories

The following exist in the account's project set, but their exact current source inventories were not recovered in this pass:

- `New-2d-game-`
- `hollowvale`
- `-ai-development-npc-behavior-`
- `Ai-game-creation-brain-development-tool`
- `muse-bridge`
- `adventure-game-demo-v2-`

Do not infer that a repository is empty or migrated solely from a display name or prior conversation. Inspect its current branch and commit history separately.

## 6. Historical source snippets versus current code

Historical code-writing conversations may contain code that was later edited, replaced or never committed. This archive currently has recovered identifiers and selected exact diffs, but not a verbatim transcript-complete source dump. For any code reuse, prefer the exact repository commit/file and record the source SHA.