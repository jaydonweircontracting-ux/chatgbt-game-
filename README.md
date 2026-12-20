# The Living World

A persistent-world sandbox RPG and civilization simulation: nature, people, settlements, technology, history and the player share one evolving world.

## Current build

The first browser-playable vertical slice is a seeded top-down world with terrain variation, autonomous people, basic needs, exploration, inspection, a chronicle, pause/speed controls, day/year time skips, and browser-local autosave with manual save/load. This is a foundation prototype, not a claim that the complete game is implemented.

## Run locally

This first slice is dependency-free. Open `index.html` in a modern browser or serve the repository with any static HTTP server.

## Design principles

1. One authoritative world state and simulation clock.
2. Deterministic generation from a seed; simulation randomness must use the seeded random generator.
3. People are individuals with needs, traits, memories and goals.
4. Nature, resources, people and civilization affect one another.
5. The player participates in the world; the world does not revolve around the player.
6. Simulation detail scales with relevance and distance.
7. Save data is versioned and validated; incompatible saves are never silently discarded.
8. Features are not complete until tested and documented.

## Planned architecture

- World: seed, terrain, hydrology, climate, biomes and resources.
- Ecology: plants, wildlife, population and food webs.
- People: identity, needs, perception, decision-making, memory and relationships.
- Civilization: households, work, production, storage, settlements, trade and governance.
- Player: movement, survival, inventory, crafting, combat, quests and progression.
- Presentation: 2D, isometric/2.5D and 3D renderers over shared world data.
- Tools: World Studio, asset pipeline, inspectors, debugging and simulation controls.

## Project tracking

- [Current project status](PROJECT_STATUS.md)
- [Master roadmap](ROADMAP.md)
- [Append-only progress log](PROGRESS_LOG.md)
- [Development workflow](DEVELOPMENT_WORKFLOW.md)
- [Changelog](CHANGELOG.md)

The progress log is the durable development history. Every meaningful session must update it and keep the status and roadmap aligned with verified implementation.

See [GAME_DESIGN.md](GAME_DESIGN.md), [ARCHITECTURE.md](ARCHITECTURE.md), and [TEST_PLAN.md](TEST_PLAN.md).
