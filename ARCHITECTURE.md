# Technical Architecture and Engineering Guardrails

## Source of truth

There must be one authoritative simulation state. Renderers and UI are read-only projections that issue commands; they must not own duplicate copies of world facts.

## Initial module boundaries

- `core/`: seeded RNG, clock, event bus, IDs, serialization and validation.
- `world/`: terrain, elevation, water, climate, biomes and resources.
- `ecology/`: plants, wildlife and food webs.
- `people/`: identity, needs, perception, action selection, memory and relationships.
- `society/`: households, construction, jobs, production, trade and governance.
- `player/`: player state and RPG actions.
- `render/`: 2D, isometric and 3D renderers.
- `tools/`: inspectors, debug overlays and world editor.
- `tests/`: deterministic, unit, integration and performance tests.

The current prototype is intentionally a single-file proof of concept. Refactor only after behaviour is covered by tests.

## Determinism

All simulation randomness must be injected through a seeded RNG. Never use ambient randomness inside simulation rules. Given the same seed, initial state, command sequence and simulation version, results should be reproducible.

## Time and scheduling

Use integer simulation ticks and explicit system schedules. Each system declares its cadence and dependencies. Fast-forward uses the same system rules at coarser documented intervals, not arbitrary UI-only time changes.

## Entity identity and persistence

Use stable IDs, not array indexes, as long-term identity. Save files require a schema version, world seed, simulation clock, entity state and event history. Validate before loading; migrate known older versions; reject unsupported versions with a clear error. Saving must be atomic where the platform allows it.

## AI decision model

Separate perception, candidate action generation, scoring, commitment and execution. Score actions using need urgency, expected benefit, travel cost, risk, personality, skill and social context. Add cooldowns and interruption rules to prevent oscillation and repetitive loops. Every action must have preconditions and a measurable outcome.

## Performance

Use spatial indexes for nearby entity and resource queries. Simulate nearby agents at high detail, regional agents at reduced cadence and distant populations in aggregates. Profile before optimizing. Long skips must have bounded runtime and report what was simulated at reduced fidelity.

## Rendering

Rendering must not mutate simulation state. Use a camera transform and world-space coordinates. Keep hit-testing consistent with drawing. Avoid per-frame allocation in hot loops. Separate terrain chunks and entity layers.

## Quality gates

- Lint/type checks where applicable.
- Deterministic seed regression tests.
- No NaN or out-of-range needs.
- No dead entity can act.
- Resource creation/removal is accounted for.
- Time skip parity tests.
- Save/load round-trip tests before persistence is declared complete.
- Browser console free of uncaught errors.
- GitHub Pages deployment checked after each release.
