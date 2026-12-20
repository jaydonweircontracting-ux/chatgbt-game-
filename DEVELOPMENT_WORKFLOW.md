# Development Workflow and Progress Recording

This is the required operating process for every future development session in the master repository.

## 1. Start every session by reading the project record

Read, in this order:
1. `PROJECT_STATUS.md` — what is actually implemented and what is currently active.
2. `ROADMAP.md` — dependencies and next milestones.
3. The latest entry in `PROGRESS_LOG.md` — what happened last and what remains.
4. `GAME_DESIGN.md`, `ARCHITECTURE.md`, and `TEST_PLAN.md` for the system being changed.

Inspect the current branch and latest commit before editing. Do not assume the previous chat's state is the repository's current state.

## 2. Plan before changing code

For each milestone:
- State the intended outcome and the player/NPC-visible behaviour.
- Identify dependencies and systems at risk.
- Write acceptance criteria before or alongside implementation.
- Prefer small vertical slices over broad incomplete systems.
- Preserve working behaviour; avoid replacing a system unless tests justify it.

## 3. Implement and test

- Keep one authoritative world state.
- Keep simulation rules separate from rendering and UI as the codebase grows.
- Use seeded randomness for all simulation outcomes.
- Add tests for the new behaviour and regression tests for affected systems.
- Test normal time and accelerated time.
- Test save/load and invalid or old save data.
- Check desktop and mobile layout when UI changes.
- Do not label syntax validation as gameplay validation.

## 4. Record progress in the same change

Every meaningful code change must update:
- `PROGRESS_LOG.md` with goal, implementation, files/commit, tests, results, deployment, limitations, next action.
- `PROJECT_STATUS.md` if current implementation or active milestone changed.
- `ROADMAP.md` when a milestone status or dependency changes.
- `TEST_PLAN.md` with new acceptance criteria and actual results where applicable.
- `CHANGELOG.md` for user-visible release changes.

A feature must not be marked complete without evidence. Use `Not run` or `Pending` honestly.

## 5. Release and deployment

For changes to the playable game:
1. Run all available automated checks.
2. Inspect GitHub Actions for the exact commit SHA.
3. Confirm test, build, and deploy jobs succeeded.
4. Open the GitHub Pages URL and verify the live page loads.
5. Record the workflow URL, commit SHA, and outcome in `PROGRESS_LOG.md` and `CHANGELOG.md`.

A queued, cancelled, or partially successful workflow is not a successful release. Never send a play link as newly updated until the exact release is verified.

## 6. Handoff format

At the end of each session, leave:
- what changed;
- commit SHA(s);
- tests and honest outcomes;
- deployment state;
- known issues;
- one clear next action.

The repository documents are the durable project memory. Chat history is supplementary.
