# Project Status — The Living World

**Repository:** `jaydonweircontracting-ux/chatgbt-game-`  
**Master branch:** `main`  
**Project role:** Master development environment for the living-world game.  
**Current phase:** Playable foundation / core simulation prototype.

> This file is the current source of truth for project status. A feature is not complete because it is planned, documented, or visible in a mock-up. Use the evidence column and test status to distinguish implemented work from intentions.

## Project definition

Build a persistent-world sandbox RPG and civilization simulation in which geography, climate, ecosystems, autonomous people, knowledge, settlements, technology, history, and the player share one evolving world. The player can participate, but the world must continue to function independently.

The new repository is the master project. Keep the four existing game repositories intact; reuse or port their systems deliberately, with compatibility checks and documented decisions.

## Current state

| Area | Status | Evidence / limitation |
|---|---|---|
| Seeded top-down terrain | Implemented prototype | Terrain uses a world seed; needs stronger geography, hydrology, and seed regression tests. |
| Autonomous people | Early prototype | Needs, traits, movement, goal scoring, perception, memories, and basic social interaction exist. |
| Food / stone gathering | Early prototype | Finite spatial resource nodes and personal inventories exist; communal food no longer increases automatically. Production and storage systems are not yet implemented. |
| Eating / survival | Early prototype | Hunger, warmth, energy, health, and food consumption exist; survival balancing remains incomplete. |
| World chronicle / discoveries | Basic implementation | Event history and discovery counters exist; needs durable event taxonomy and history. |
| Save / load | Browser prototype | Browser-local save and autosave exist; versioned schema, migrations, and corruption handling remain to be completed. |
| Time acceleration | Prototype | Year skip now advances people’s age and no longer invents births or discoveries; it remains a coarse approximation, not a full-fidelity simulation. |
| Automated checks | Initial CI | Workflow extracts inline JavaScript and runs `node --check`; gameplay regression tests are still needed. |
| GitHub Pages | Previously successful; latest release pending verification | Confirm the latest workflow and live page before declaring a release deployed. |
| Full ecology, settlements, player RPG, 3D, World Studio | Planned | Not yet implemented as complete systems. |

## Current milestone

**Milestone 01 — Reliable playable foundation**

- [x] Seeded terrain and initial world.
- [x] Individual autonomous people and core needs.
- [x] Basic exploration and local perception.
- [x] Basic resource gathering and personal inventory implementation.
- [x] Chronicle, discoveries, simulation controls, and browser-local persistence.
- [x] Add initial automated gameplay regression tests for seeded worlds, food accounting, aging, births and persistence.
- [ ] Verify resource gathering, eating, regrowth, and save/load in a real browser session.
- [ ] Verify the latest Pages deployment against the exact commit on `main`.
- [ ] Fix any regressions before starting the next major system.

## Active development focus

1. Make the world-generation engine coherent and testable.
2. Build NPC perception, decision-making, communication, memory, and learning as distinct systems.
3. Make survival and resource loops reliable before adding more needs.
4. Develop ecology: species, plant life cycles, wildlife populations, habitat, food webs, and seasons.
5. Build construction, farming, households, and settlements from real material and population constraints.
6. Add family, economy, culture, technology, and civilization layers.
7. Integrate the player RPG into the same authoritative simulation.
8. Add 2D / isometric / 3D presentation and World Studio after the simulation foundation is dependable.

## Release rule

Do not call a feature complete until it has:
- a clear design and acceptance criteria;
- implementation in the repository;
- relevant automated and/or documented manual tests;
- regression checks against existing systems;
- updated progress records;
- a successful deployment when it changes the playable release.

See [ROADMAP.md](ROADMAP.md), [PROGRESS_LOG.md](PROGRESS_LOG.md), and [DEVELOPMENT_WORKFLOW.md](DEVELOPMENT_WORKFLOW.md).
