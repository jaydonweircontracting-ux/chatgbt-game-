# The Long Run → NPC Behavior V2 Migration Audit

Prepared 2026-12-29. This document deliberately separates verified lineage from unverified migration claims.

## 1. Project identity and original architecture

**RECORDED IN HISTORY (2026-12-20):**
- `2d-game-` was identified as **The Long Run**, the original 2D world/civilization project.
- NPC Behavior was a separate NPC simulation/behaviour development project.
- The proposed architecture at that time was The Long Run as authoritative world/civilization foundation and NPC Behavior as an experimental testbed. Proven NPC behaviour would transfer through defined interfaces.
- A separate `chatgbt-game-` master repository was created to coordinate the blueprint and prototype without damaging the existing projects.

## 2. What is currently verified

### The Long Run repository

**VERIFIED IN SOURCE:** Current `2d-game-/index.html` is an **AI Development Studio** dashboard.

The page states:
- “Long Run snapshot preserved 2026-12-27 (41MB tarball, repo history untouched)”.
- It observes NPC Behavior V2 and Adventure.
- It lists the V2 port and character overhaul / town board as 100% in the dashboard, and the AI Development Studio as 20%.

The dashboard provides 30-minute, 1-hour, 4-hour, 8-hour and 10-hour autonomous-work authorization controls with three permission levels. This is a dashboard representation; it is not proof of actual agent execution.

**UNVERIFIED:** Exact tarball filename/path, checksum, contents, extraction status, completeness, and whether it includes the full source plus history. The 41 MB size and preservation statement are currently a claim in the root page, not a separately verified archive manifest.

### NPC Behavior V2 repository

**VERIFIED IN SOURCE:** Current `npc-behavior-v2-/index.html` includes a large inline simulation. It contains an explicit code section:

`// ===== The Long Run industry, ported (src/industry.ts) =====`

The same section includes:
- `SMELT_RECIPES` for copper, tin, bronze, iron and charcoal.
- `ORE_NAMES`.
- Mine creation and upgrades: `ensureMine()`, `upgradeMine()`.
- Ore extraction: `extractOre()`.
- Furnace processing: `furnaceTick()`, `pickSmelt()`.
- Tree harvesting: `fellTree()`.
- Material delivery and construction: `constructionStep()`.

This proves at least one explicit source lineage from a Long Run TypeScript module (`src/industry.ts`) into the V2 inline code. It does not prove a complete migration of the whole Long Run project.

The current V2 page is labelled BUILD #0785; latest inspected commit is `45cae82a20f67c68f679f6f112619e368a6a7aac`.

## 3. Exact migration sequence — evidence gaps

The retrieved conversation history contains no confirmed:
- source commit SHA from The Long Run used as migration base;
- branch name or PR for the port;
- exact list of files copied;
- exact commit that introduced the V2 port;
- file-by-file mapping of original TypeScript modules to inline V2 functions;
- save-schema transformation or version migration;
- identity mapping for NPCs, households, buildings, settlements or resources;
- tests proving old Long Run saves load in V2;
- parity report for geography, ecology, families, economy, governance and history;
- deletion or retirement list for original Long Run systems.

Do not claim these steps occurred without inspecting the preserved tarball and Git history.

## 4. Timeline supported by recovered evidence

- **2026-12-20:** The Long Run and NPC Behavior are explicitly described as separate projects; proposed authoritative-world / experimental-NPC split. Master Living World repo begins as a separate coordinating foundation.
- **2026-12-27:** User states The Long Run has been ported to NPC Behavior V2 and proposes repurposing the old Long Run repository as AI Development Studio. The assistant recommends preserving the original repository/history and verifying migration completeness before deletion or replacement.
- **2026-12-27:** Current Long Run root page reports a 41 MB snapshot tarball preserved and the repository history untouched; it now presents AI Development Studio.
- **Current V2 source:** Explicit inline port comment for `src/industry.ts`, and other Long Run-derived functions/systems are present. The full source lineage remains to be inventoried.

## 5. Required migration manifest to finish the audit

For every original Long Run module, record:

| Field | Required evidence |
|---|---|
| Original path | Exact path in preserved snapshot / historical commit |
| Original blob SHA | Git object identity |
| Destination path | Exact V2 path or inline function range |
| Destination commit | Commit that introduced the port |
| Transform | Copy, rewrite, adapter, merge, or intentionally omitted |
| Data/schema | Entity fields, IDs, persistence and migration |
| Tests | Unit, integration, save/load, parity and time-skip |
| Status | Ported / partial / planned / intentionally retired / unknown |
| Notes | Behavioural differences and known regressions |

## 6. Safety rule

Do not delete the Long Run snapshot, rewrite its history, or treat the dashboard's 100% indicator as proof of complete migration until the tarball has been inventoried, compared with the historical source tree, and every subsystem has a documented destination or explicit retirement decision.