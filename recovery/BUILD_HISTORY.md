# Build and Commit History

Prepared 2026-12-29. This is an evidence ledger, not a claim that every build number has been recovered.

## NPC Behavior V2 — confirmed current build and early commit sequence

**Latest inspected source:** BUILD #0785  
**Commit:** `45cae82a20f67c68f679f6f112619e368a6a7aac`  
**Commit title:** “BUILD #0785 — survival-first NPC conversations”  
**File changed:** `index.html`

The exact commit diff:
- Updates displayed build marker from #0781 to #0785.
- Adds `conversationUrgency(p)`.
- Conversation urgency now covers food, water, rest and cold.
- New conversation candidates must have food and water above 6, energy above 3 and warmth above 3, and not be occupied by another action.
- Existing conversations are interrupted when a participant has an urgent survival need.
- Adds a fixture check for food/rest/cold interruption alongside existing conversation checks.
- Sets `window.__AG_BUILD = 785`.

This is a source-confirmed code change. The diff shows test assertions added to an in-game conversation fixture; it does **not** by itself establish an independently run browser test result.

### Early V2 commits visible in the repository history

| Build / commit | Commit title | Date (GitHub record) |
|---|---|---|
| #1 — `500dabba6c4f75ae80a8ad8ed8939d917e68597a` | start over | 2026-12-20 |
| #2 — `8ab9fe3470e808f84ee77ed31316f1b763d90d8b` | world zoom clock | 2026-12-20 |
| #3 — `82e5913efdf1461f8d5462bb1a26940724636515` | death grey | 2026-12-20 |
| #4 — `1a6cf2c3dcf62ed9c7177c36184ff510b3789b41` | view cone gone on death | 2026-12-20 |
| #5 — `be61253102003ab4d750ae06136a37038fc6a1bc` | thirst drains HP | 2026-12-20 |
| #6 — `f596a03e1d8ed68822edb0f849e941e80f16a995` | seek food water inventory eat | 2026-12-20 |
| reset — `25339060d9b1c174aaeda896ad282951d688356c` | Delete everything blank BUILD 1 | 2026-12-20 |
| foundation — `0be0df29daf3c13a96b887c29b64119498a4b485` | Build green wilderness world foundation | 2026-12-20 |
| — `11101a17fb4114473b6cf1725e394536c7212681` | Add build number indicator in top-right corner | 2026-12-20 |
| — `fb2f44642ae390b5331f2dd13388466876609eb7` | Fix date and time display after build indicator update | 2026-12-20 |
| #9 — `b98409f6590a4c7e49b71da8745032a05bfd5e3d` | tap NPC UI | 2026-12-20 |
| #10 — `3265ae7d8608280b2971d94e55b9193e8c3155c2` | fix green blank UI order | 2026-12-20 |
| #11 — `87e91a84cb49c95fa7e68227ae15f46679ee55eb` | HP hunger thirst UI | 2026-12-20 |
| #12 — `7608347093f32afe5fe37123a5290858843b6428` | live update indicator | 2026-12-20 |
| #13 — `7a7406caab6127d248e8cd321ec3d82d9577f60c` | skip 1hr 10hr 1day | 2026-12-20 |
| #14 — `20577f81a7319947611277f4e90dc6828083dfe8` | yellow sight cones | 2026-12-20 |
| #15 — `4170ce9cb5730b00b1a18bae2732bd3b5de0b036` | sight cone only | 2026-12-20 |
| #16 — `2d5a5b19d0e9e0809312b7a21e4e043ba8cf62db` | stats bars inventory tab | 2026-12-20 |
| #17 — `8d6b288c4cc472e868a6facca67b7f354139a583` | memory discovery tabs | 2026-12-20 |
| #18 — `3ec0003b6b80f22dec5efa7b01cc590ab0f660cd` | thoughts feelings tabs | 2026-12-20 |
| #19 — `ffe663fce5e25ec445154c5d4e467d966a6887de` | relationship tab | 2026-12-20 |
| #20 — `da0b967ff1504c98876c8c3cb1bcffb0018d0599` | tabs top info below | 2026-12-20 |
| #21 — `7d2ad4dade7c041cae1cfabb173384f962bdd615` | conversation tab | 2026-12-20 |
| #22 — `d9983e094f49e5cf061565197b08372b2e65a56a` | goals tab | 2026-12-20 |
| #23 — `9aee19cce1bdeec65fe308b16225d2446768f97f` | priority tab | 2026-12-20 |
| #24 — `ea27e0b2b6d5603b657a72b0b8ed9b17fd60f1b5` | crafting study tabs | 2026-12-20 |
| #25 — `2c1f873dcc78eb8c3ddf84f37b6e3e4b5cda579d` | priority stay alive | 2026-12-20 |
| #26 — `5d5ce3c10a9167b41fd72d2a33f0e70412e1d17b` | hide time skip | 2026-12-20 |
| #27 — `bdedd06aa10ac275af09ec42ebdd0052a6a4b091` | berries names gender age | 2026-12-20 |
| #28 — `700f3f31cb87c48882b4ac2d37342bfe1184fc1b` | fix hide skip NaN | 2026-12-20 |
| #29 — `70b65582fee594ee6bd78c227c193be0aa107b0a` | combat skills statpoints XP | 2026-12-20 |
| #30 — `8eaa6d1d671f12d3d32d1e13bd63526b1176ed85` | stat points STR DEX LUCK INT | 2026-12-20 |
| #31 — `dcf207fac2d4499fcea72f2c2af93cbcb38bc880` | RuneScape skills tab | 2026-12-20 |
| #32 — `4d53deb31c42430bee1405462f2681e8856470e6` | show time under clock | 2026-12-20 |
| #33 — `2918e7377953c6d003ee52a5626df17d00d06e55` | slow food thirst drain | 2026-12-26 |
| #33 fix — `f4e8bb5fc2f4d1c402670f8d42f909357ed64a8c` | slow food thirst drain fixed | 2026-12-26 |
| #34 — `d278b1898daaabdc99576cc300ea1d7c5db5bcde` | drain 12 hours | 2026-12-26 |
| #35 — `439fb62e227485c7c36e337298fd7c0908ce4013` | HP drain at zero food water | 2026-12-26 |
| #36 — `7e5f4a8f1356da5a34fb903123d2fc9c4687f616` | slower HP drain | 2026-12-26 |
| #37 — `014b9c739620f0925bb16b3bd570b66ec52d8eb2` | death grey stops | 2026-12-26 |

### Additional build references recovered from conversations

- Adventure BUILD 537: `scripts/gen-code-index.mjs`, `docs/CODE_INDEX.md` (89 modules), `tests/real-game/helpers.mjs`; helpers `setupGame()`, `exitInterior()`, `getPos()`, `canMove()`, `makeChecker()`; smoke 7/7; commit `084ee0b`.
- Adventure BUILD 538: `spawnTestGoat`, `removeTestGoat`, `tests/real-game/combat.mjs` 9/9, `docs/RECOVERY_PROTOCOL.md`, `scripts/safe-run.mjs`, `docs/TASK_QUEUE.md`, `docs/RESEARCH.md`; commits `87e7875`, `0ba222e`; loot remained unverified.
- Adventure BUILD 556: `scripts/consistency-audit.mjs`; five consistency checks; commit `d3e0477`, worker `628b40b`.
- Adventure BUILDS 591–592: rat sprites, quest and save-system work; localStorage key `adventure-game-save-v2`; actual reload verification incomplete.
- Adventure BUILD 678: commit `51160b3`; `src/game/dev/hexTools.ts`, `src/game/interiors.ts`; 54,884 tests pass, 7/7 Playwright smoke tests, build/tsc clean; deployment HTTP 204 but live unconfirmed. Unresolved: still uses BUILD 673 housing beds; no furniture PNGs/image tool; anchor save/load untested; phone playtest pending.
- Adventure BUILDS 862–866: Asset Studio selection/deletion/highlight/freeze/minimize fixes; source checks passed, live/mobile/deployment unverified.
- Adventure BUILD 897: deployed, commit `cb8cbdd`; 16,560-cell world regression and browser/movement/doorway tests passed.
- Adventure BUILDS 901–906: guard combat, pipeline checks and shoreline overhaul; deployment state varies / some pending.
- Adventure BUILDS 986–988: camera button failure/fix; BUILD 988 deployed, GitHub Actions build/deployment jobs passed (Build #1551).
- Master Living World: commit `6a97f61452d0fcde4222cbb6a5c5dae54871111d` titled “QA audit, game health diagnostics, and 360-day calendar fix”; successful Pages workflow run #32.
- NPC Behavior V2 conversation summaries also mention builds #0313–#0314 (coordination docs and parallel conversation experiment), and #0433–#0482 as a set of proposed cognition-roadmap targets. Treat #0433–#0482 as **PROMPT / PLAN**, not confirmed shipped builds, except #0434 commit `f25f344` with the world overhaul study file and medieval house work.
- Later V2 references: #0451 `2f5855d`, #0453 unknown-topic experiment, #0455 `a5f50e9`, #0456 innovation, #0459 `a5556d8`, #0462 mega-list `abf5d87`. These were historical references; contents not all independently inspected.

## Completeness warning

This table is a partial recovered ledger. The V2 repository is currently labelled #0785, but the full intervening build sequence has not yet been exported. Adventure's build sequence is also incomplete. A complete chronological export requires paginating repository commits and extracting build markers/diffs rather than guessing missing build numbers.