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
