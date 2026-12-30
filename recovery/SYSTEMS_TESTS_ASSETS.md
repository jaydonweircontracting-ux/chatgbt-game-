# Systems, Tests, Assets, Architecture and Unfinished Work

Prepared 2026-12-29.

## 1. Master architecture — current documented design

The authoritative design document is [`ARCHITECTURE.md`](https://github.com/jaydonweircontracting-ux/chatgbt-game-/blob/main/ARCHITECTURE.md).

Its central rules:
- One authoritative simulation state, world clock, identity model and persistent record of world facts.
- The Long Run is the intended authoritative world/civilization foundation.
- Adventure and Hollowvale connect through adapters and render the shared world.
- NPC Behavior is an isolated intelligence laboratory; validated improvements transfer into the authoritative People system.
- UI/renderers are read-only projections that issue commands, not duplicate world-state owners.
- Preserve existing source projects; migrate incrementally behind versioned interfaces.
- Seeded deterministic RNG; no ambient random calls inside simulation rules.
- Time skips must advance all relevant systems and be tested.
- LOD: near detailed, regional simplified, distant aggregated, historical summarized.

Target module boundaries:
- `core/`: RNG, clock, scheduler, event log/bus, IDs, commands, serialization, validation.
- `world/`: map, terrain, elevation, water, climate, soil, biomes, resources.
- `ecology/`: plants, wildlife, habitats, food webs.
- `people/`: identity, needs, perception, action selection, memory, learning, skills, relationships.
- `society/`: households, construction, jobs, production, storage, trade, settlements, culture, governance.
- `player/`: player state, movement, survival, inventory, crafting, combat, quests, progression.
- `adapters/`: Adventure, Hollowvale, experimental NPC systems and renderers.
- `render/`: 2D, 2.5D/isometric and 3D presentation.
- `tools/`: inspectors, World Studio, debug overlays, import/export, profiling.
- `tests/`: deterministic unit, integration, persistence, regression, performance.

These are target boundaries, not proof that those directories exist in all repositories.

## 2. Master Living World tests

Exact source: [`test/game.test.cjs`](https://github.com/jaydonweircontracting-ux/chatgbt-game-/blob/main/test/game.test.cjs).

The current file defines nine Node tests:
1. New world starts with no magically generated communal food.
2. Same seed reproduces terrain and resource placement.
3. Changing the seed changes actual terrain.
4. Food stores do not increase without production or gathering.
5. Time skip advances age by elapsed days and does not invent births.
6. Save/load preserves gathered resources and inventories.
7. Calendar uses a consistent 360-day year with four 90-day seasons.
8. Live health diagnostics detect valid world invariants.
9. Health diagnostics detect invalid NPC need values.

Harness facts:
- Node `node:test`, `node:assert/strict`, `vm`.
- Extracts exactly one inline `<script>` from `index.html`.
- Lightweight fake DOM, canvas context and localStorage.
- Uses `window.__LIVING_WORLD_TEST__` hooks in test mode.

**Test result status:** The repository's current commit `6a97f61452d0fcde4222cbb6a5c5dae54871111d` has a completed successful GitHub Pages workflow run #32. The available run record does not separately expose the individual test job details in this audit, so this archive does not mark all nine tests individually passed from that fact alone. Earlier progress entries explicitly said some gameplay checks were pending.

## 3. Adventure tests and QA evidence

- BUILD 537: real-game helpers `setupGame()`, `exitInterior()`, `getPos()`, `canMove()`, `makeChecker()`; smoke tests 7/7 reported.
- BUILD 538: `tests/real-game/combat.mjs` 9/9 reported; combat test verified damage 40 → 31 after turning to face the target.
- BUILD 556: five consistency checks in `scripts/consistency-audit.mjs`: no duplicate NPC names, dialogue name references resolve, all ten quest givers exist, NPC IDs unique, plus one additional check recorded in the conversation.
- BUILD 678: 54,884 tests pass; 7/7 Playwright smoke tests; build and TypeScript checks clean; deploy HTTP 204 but live state unconfirmed.
- BUILD 897: 16,560-cell world regression plus browser/movement/doorway tests passed; deployment reported.
- BUILDS 901–906: guard combat, pipeline and shoreline checks; some deployment state pending.
- BUILD 988 / Actions Build #1551: camera-controls fix and build/deploy jobs reported passed.

See [Adventure code index](https://github.com/jaydonweircontracting-ux/Adventure-game-/blob/main/docs/CODE_INDEX.md) for module-level test-reference counts. Those counts are not a substitute for test result logs.

## 4. NPC Behavior V2 test evidence

BUILD #0785 adds assertions to the conversation fixture for:
- Alternating turns.
- First-meeting ordering.
- Landmark route.
- One speaker per tick.
- All turns delivered.
- All eight compass directions.
- Survival interruptions for food, rest and cold.

The same commit adds `conversationUrgency(p)` and gates new social candidates by food, water, energy and warmth. This is verified in the commit diff.

**UNVERIFIED:** The full fixture execution result, external browser automation result, save/load under simultaneous conversations, and long-duration stability for this exact commit were not independently recovered.

## 5. Asset inventory and references

**Adventure confirmed asset reference:**
- `public/mobs/rat_sheet.png` — rat sprite sheet integrated around BUILDS 591–592.

**Adventure asset pipeline references:**
- `kitAssets.ts` loads `public/kit/tileset.png` (CraftPix island-kit tileset).
- `characterCreator.ts` composes character sheets and attack sprites.
- `StoneSoupDungeon.tsx` appears in the generated 89-module index.
- Prior conversation notes mention a 55 MB FBX house asset; its exact path, format import result and commit are unverified.

**REA research/reference inputs recorded in conversation:**
- `YerTozi-v0.27-windows.zip`
- `1.0.9.zip`
- `exiled-kingdoms.apk`
- REA repository: https://github.com/morluto/rea.git

Research topics: tectonics, erosion, rivers, biomes, seasons, equator, forests, overlays, export and save/load.

**NPC Behavior V2 world-overhaul reference:**
- `development/WORLD_OVERHAUL_STUDY.md` records visual references for denser pixel trees, turquoise rivers, sandy coasts, named geographic features, medieval half-timbered buildings, cobble roads, farms, fences, bunting and camp layouts.

This is a partial asset/reference inventory. Full public/asset directories, binary files, image dimensions, license/provenance and hashes remain to be extracted.

## 6. Database and persistence schemas

No SQL database schema was confirmed in the inspected game repositories. The master prototype is browser-local and uses a JavaScript state object plus localStorage; the test harness mocks localStorage.

Confirmed or recovered data concepts:
- Master world: seed, day, minute, pause/speed, food, discoveries, people, events, selected person, terrain, dimensions, weather, temperature, resources.
- Master person: ID, name, age, gender, position, target, hunger, energy, warmth, health, mood, social, relationships, inventory, known places, memory, personality traits, job, alive/action state.
- V2: `people`, `convos[]`, personal inventory, memory, relationship, thought, goal, priority, brain/body fields, event/chronicle, households/houses, family links and construction/industry state.
- V2 cognitive schemas `p.brain`, event-log schema and reasoning records were proposed in the #0433–#0482 directives; implementation is not fully verified.
- Master architecture requires versioned saves and validation; current robust migration coverage remains outstanding.

## 7. Unfinished features / known gaps

### Master Living World — roadmap-confirmed planned work
- Separate world generation from rendering and ongoing simulation.
- Coherent elevation, watersheds, rivers, lakes, coastlines, soil, climate, biomes and seasons.
- Formal NPC perception/knowledge/action selection/communication/memory/learning.
- Full species-based ecology and wildlife food webs.
- Water access, shelter, fire, warmth, weather exposure and balanced needs.
- Tools, recipes, construction, storage, farms, households and settlements.
- Families, production, transport, trade, markets, culture, institutions, governance, technology and politics.
- Player RPG integration and shared 2D/2.5D/3D renderers.
- World Studio and asset pipeline.
- Versioned save migrations, determinism/time-skip parity, performance/scale and mobile/desktop verification.

### The Long Run / NPC Behavior V2
- Exact source-to-destination migration manifest remains missing.
- Full snapshot tarball inventory/checksum not confirmed.
- No verified feature-parity report across Long Run systems.
- No verified save migration for old Long Run saves.
- Current V2 code is monolithic; no complete module map yet.
- Knowledge/learning and conversation persistence need stronger end-to-end evidence.
- 100/1,000-year simulation fidelity and stability require measured tests.

### Adventure
- Independent 3D engine integration remains incomplete in the recovered record; actual Adventure world/NPC/collision/interactions/combat/inventory/save progression need to be integrated and verified together.
- BUILD 678 placement still used BUILD 673 housing beds; furniture PNGs unavailable in that workflow; anchor save/load and phone playtest pending.
- Historical defect: `updateGoat` ignored `isFieldPositionBlocked`; combat repair list contained eight defects, exact remaining seven not fully recovered.
- Historical PR #59 independent 3D engine had a quest test failure due missing `parseQuestStates`; merge/deployment/integration not confirmed.
- Some 3D river/terrain and UI iterations were rejected or deployment status uncertain; do not infer latest live state from an old build note.

### AI Development Studio / Muse
- AI Development Studio dashboard exists in current Long Run repo, but its 20% indicator is not a measured completion metric.
- Autonomous agent execution, branch isolation, tests, long-run simulation, debate and rollback remain requirements, not proven capabilities from the dashboard.
- Muse Bridge exact integration and tool contracts remain to be inventoried.

## 8. Architecture diagrams and data schemas

No original diagram image or formal SQL/ERD was recovered in this pass. The master `ARCHITECTURE.md` and `GAME_DESIGN.md` are the durable text architecture sources. They define the system boundaries and ownership above.

The V2 single-file source itself contains data structures and code comments; it must be parsed and documented before claiming a complete schema inventory.