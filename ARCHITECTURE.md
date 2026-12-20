# Technical Architecture and Engineering Guardrails

## Source of truth

There must be one authoritative simulation state, one world clock, one identity model and one persistent record of world facts. Renderers and UI are read-only projections that issue commands; they must not own duplicate copies of world facts.

The Long Run is the intended authoritative world/civilization simulation foundation. Adventure and Hollowvale connect through adapters and render the shared world. NPC Behavior is an isolated intelligence laboratory; validated improvements are transferred into the authoritative People system. The master repository coordinates product design, architecture, integration contracts, acceptance tests and progress history.

## Project boundaries

- **The Long Run:** world generation, geography, climate, hydrology, ecology, people, discoveries, families, settlements and long-run civilization simulation.
- **Adventure:** player-facing RPG, 3D world presentation, movement, combat, survival, equipment, buildings, creatures, quests and adventure UI.
- **Hollowvale:** preserved 2D adventure code and entry point; integrate through adapters without a competing terrain/ecology/clock.
- **NPC Behavior:** experimental testbed for needs, cognition, communication, memory, learning and social behaviour; not a second production brain.
- **Master repository:** shared blueprint, architecture contracts, implementation status, roadmap, acceptance plan and development history.

Do not blindly merge repositories. Preserve existing source projects, reuse working code and migrate incrementally. The authoritative simulation owns facts; presentation projects consume snapshots, events and commands through versioned interfaces.

## Initial module boundaries

- `core/`: seeded RNG, clock, scheduler, event log/bus, IDs, commands, serialization and validation.
- `world/`: planet/map, terrain, elevation, water, climate, soil, biomes and resources.
- `ecology/`: plants, wildlife, habitats and food webs.
- `people/`: identity, needs, perception, action selection, memory, learning, skills and relationships.
- `society/`: households, construction, jobs, production, storage, trade, settlements, culture and governance.
- `player/`: player state, movement, survival, inventory, crafting, combat, quests and progression.
- `adapters/`: interfaces for Adventure, Hollowvale, experimental NPC systems and renderer-specific input/output.
- `render/`: 2D, isometric/2.5D and 3D renderers; no authoritative simulation rules.
- `tools/`: inspectors, World Studio, debug overlays, import/export and profiling.
- `tests/`: deterministic unit, integration, persistence, regression and performance tests.

The current master prototype is intentionally a single-file proof of concept. Refactor only after behaviour is covered by tests; do not rewrite functioning systems just to match this folder structure.

## Determinism

All simulation randomness must be injected through a seeded RNG. Never use ambient randomness inside simulation rules. Given the same seed, initial state, command sequence and simulation version, results should be reproducible. Changing a seed must change actual world features, not only a label.

## Time and scheduling

Use integer simulation ticks and explicit system schedules. Each system declares its cadence and dependencies. Fast-forward must account for all relevant systems and document any coarse approximation. It cannot merely change the displayed date. Long skips require tests for population, births/deaths, ecology, resources, construction, technology and history.

## System interaction contracts

- Geography/climate/water provide environmental conditions to ecology and people.
- Ecology exposes finite resources and habitats; harvesting and consumption update authoritative quantities.
- People act using perceived/known information; discoveries propagate only through observation, experimentation, teaching, communication or records.
- Society consumes actual labour and materials; buildings and jobs have functional inputs/outputs.
- Player actions use the same world resources and rules wherever practical.
- All meaningful changes produce events suitable for chronicle, persistence and debugging.
- UI and renderers send commands and display authoritative state; they do not silently mutate parallel copies.

## Simulation levels and performance

- Near/player-relevant: detailed individual simulation at high cadence.
- Regional: simplified behaviour and interactions at lower cadence.
- Distant: aggregated populations, production and events.
- Historical: summarized outcomes and durable records.

Transitions must preserve/reconcile population, resources, identities and important events. Profile before optimizing; define measurable budgets for entity counts, update cadence, memory and frame time.

## Persistence and compatibility

Use versioned schemas for world snapshots and entities. Persist seed/generator version, clock, identities, NPC state, memories, relationships, inventories, ecology, buildings, settlements, discoveries, political state and chronicle as systems are implemented. Validate before loading; never silently discard incompatible data. Test save, reload, migration and deterministic continuation.

## Testing and completion

A feature is complete only when its acceptance criteria pass. Syntax/build success is not gameplay verification. Maintain deterministic fixtures and tests for generation, survival priorities, resource accounting, knowledge propagation, time skips, persistence, adapters and performance. Document manual test evidence and deployment commit/run when relevant.

## Integration sequence

1. Inventory and verify actual systems in each source repository.
2. Define stable world/entity/clock/save contracts.
3. Preserve legacy implementations behind adapters.
4. Port or connect one subsystem at a time.
5. Add parity and regression tests before retiring duplicate implementations.
6. Keep NPC Behavior experimental until a behaviour passes tests in the authoritative People system.
7. Verify all presentation modes read and modify the same world state.
