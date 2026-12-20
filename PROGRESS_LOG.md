# Development Progress Log

Append a new dated entry for every meaningful development session. Never rewrite old entries to make progress appear better. Corrections should be added as a new entry.

## Entry template

```md
## YYYY-MM-DD — Short milestone / session title

- **Goal:**
- **Implemented:**
- **Files / commits:**
- **Tests run:**
- **Results:** Passed / Failed / Not run (explain)
- **Deployment:** Not required / Pending / Successful / Failed (include run URL and commit SHA)
- **Known issues / limitations:**
- **Next action:**
```

## 2026-12-19 — Master project foundation

- **Goal:** Establish the new master game repository without disturbing the four existing game projects.
- **Implemented:** Created the Living World browser prototype, seeded terrain, autonomous people, basic survival needs, exploration, inspection, chronicle, discoveries, simulation controls, time skips, person creation, and initial persistence.
- **Files / commits:** Initial foundation and project documentation are present in the repository history; see the main branch commit history.
- **Tests run:** Initial JavaScript syntax validation passed in the GitHub Actions workflow.
- **Results:** Syntax validation passed. This does not establish that all gameplay systems are correct.
- **Deployment:** Initial Pages setup required configuration; later deployment workflow run #14 completed successfully for commit `d54bc5b720d614a64e8b9c47f51f9fa4ca1b043f`.
- **Known issues / limitations:** Year skip remains a coarse approximation; automated gameplay tests and robust versioned save migrations are outstanding.
- **Next action:** Continue the physical resource loop and add automated behavioural tests.

## 2026-12-20 — Physical resource gathering milestone

- **Goal:** Move resource collection from abstract discovery toward actual world objects.
- **Implemented:** Added finite plant and stone resource nodes to generated terrain; NPC harvest actions add berries and stone to personal inventories; carried berries are consumed before shared food; plant nodes regrow during normal simulation and long skips; resource and inventory data are included in save serialization.
- **Files / commits:** `index.html`, `GAME_DESIGN.md`, and `TEST_PLAN.md`; relevant commits include `24a5da371d2a89b96ebcfec800ad43740fb968c4`, `47dc3ff2fb1a6436540f4702de3375e558942590`, and `d850feae83e9d2caf346e362844b54427a623be4`.
- **Tests run:** GitHub Actions syntax validation was running for the latest commit at the time this log was written; gameplay behaviour has not yet been browser-verified.
- **Results:** Implementation committed; do not treat the gameplay acceptance checks as passed until they are executed.
- **Deployment:** Latest deployment for this work is pending verification. See the Actions history.
- **Known issues / limitations:** Resource gathering needs gameplay verification; plant resources are not yet a full species-based ecology; stone regrowth is not implemented; year skip is still approximate.
- **Next action:** Verify gathering, depletion, regrowth, eating, save/load, and time skips; then add automated behavioural tests.

## 2026-12-20 — Progress system established

- **Goal:** Make project state and development history durable and easy to resume.
- **Implemented:** Added a status snapshot, dependency-aware roadmap, append-only progress log, and development workflow with mandatory test / deployment evidence.
- **Files / commits:** `PROJECT_STATUS.md`, `ROADMAP.md`, `PROGRESS_LOG.md`, `DEVELOPMENT_WORKFLOW.md`, and README links.
- **Tests run:** Documentation and GitHub repository updates; no gameplay code changed in this progress-system update.
- **Results:** Progress-recording system committed. The status of live deployment remains tied to the latest workflow run, not this documentation commit.
- **Deployment:** Documentation-only commit; verify the latest Actions run before reporting a new release.
- **Known issues / limitations:** The log is a documented workflow, not an automatic AI memory or a fully automated gameplay test suite. Each future session must append a new entry and update status / roadmap when evidence changes.
- **Next action:** Add gameplay-level tests and make the world generation engine independently testable.


## 2026-12-20 — Consolidate complete game vision and project architecture

- **Goal:** Preserve the complete living-world game vision as the permanent blueprint for all related development.
- **Implemented:** Expanded the master Game Design Document to cover the four project roles (The Long Run, Adventure, Hollowvale and NPC Behavior), planetary generation, ecology, NPC intelligence, learning and technology, settlements, families, economies, politics, history, player RPG, time simulation, World Studio, integration rules, risks, priorities and acceptance standards. Expanded the technical architecture with authoritative ownership, project boundaries, adapters, simulation levels, persistence and integration sequence.
- **Files / commits:** `GAME_DESIGN.md` and `ARCHITECTURE.md`; commit `48341bf7e8446ad5e77ebb829098cb91242c6640`.
- **Tests run:** Documentation-only change; no gameplay tests run.
- **Results:** Blueprint and architecture committed to `main`. This records intended design and does not claim the described systems are implemented.
- **Deployment:** Documentation-only; Pages deployment not required to read the GitHub source documents.
- **Known issues / limitations:** Actual implementation status remains governed by `PROJECT_STATUS.md`, source inspection and tests. Each legacy repository still requires implementation-level verification before integration claims.
- **Next action:** Continue with automated gameplay regression coverage, then advance the world foundation and NPC systems in dependency order.


## 2026-12-20 — Repair survival accounting and add gameplay regression gate

- **Goal:** Stop the prototype from faking progress and establish tests that exercise actual simulation behaviour.
- **Implemented:** Removed passive communal food generation; eating now requires stored food or personal berries. Rest recovery is gradual. Removed unearned births and discoveries from the coarse year-skip path. Corrected age advancement during year skips. Added isolated simulation test hooks and Node built-in regression tests for deterministic seeds, seed variation, food accounting, aging, births and save/load.
- **Files / commits:** `index.html`, `test/game.test.cjs`, `.github/workflows/pages.yml`, `TEST_PLAN.md`, `PROJECT_STATUS.md`, `CHANGELOG.md`; gameplay fixes commit `985f07fa96fd5f2479fd0674e6f6f071174f03e9`, test hook commit `32c1173cf33b37e03c728243070859df2f3f58c8`.
- **Tests run:** Pending GitHub Actions execution of syntax validation and Node regression suite.
- **Results:** Changes committed; tests have not yet been reported as passing.
- **Deployment:** Pending workflow.
- **Known issues / limitations:** The year skip remains a coarse daily approximation. No proper reproduction, household, shelter, fire, farming or production systems exist yet. Visual presentation remains an early placeholder.
- **Next action:** Verify CI results, then replace placeholder map/people presentation and build a genuine survival/resource loop before expanding civilization systems.


### Regression-test correction — 2026-12-20

- The first CI run exposed an over-strong aging test: it expected every person to survive a full year despite the prototype not yet having shelter/fire, while cold exposure can legitimately kill people in the current incomplete survival model.
- Narrowed the test to verify exact elapsed-time aging over a ten-day skip, while keeping the no-invented-birth assertion. This does not excuse the missing shelter/fire systems; those remain planned work.
