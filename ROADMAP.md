# Master Roadmap

This is a dependency-aware roadmap, not a promise that every feature is already present. Status changes only when implementation and evidence support the change.

Legend: **Done** = implemented and checked; **In progress** = active work; **Next** = immediate priority; **Planned** = not started; **Blocked** = dependency or issue prevents progress.

## Phase 0 — Project foundation
- [x] Establish the master repository and playable browser prototype.
- [x] Add master design, architecture, test plan, and Pages workflow.
- [x] Establish a durable progress-recording process.
- [ ] Add gameplay-level automated tests and CI regression coverage.
- [ ] Confirm current Pages deployment and live build identity.

## Phase 1 — World-generation engine
- [ ] Separate world generation from rendering and ongoing simulation.
- [ ] Build deterministic seeded RNG and generation test fixtures.
- [ ] Generate elevation, watersheds, rivers, lakes, coastlines, soil, climate, and biomes coherently.
- [ ] Add seasons, latitude / climate bands, weather, and environmental transitions.
- [ ] Add world inspection overlays and reproducible export/import.
- **Exit gate:** same seed + same generator version produces the same world; water flows plausibly; saved worlds do not regenerate.

## Phase 2 — NPC brain and social cognition
- [ ] Formalize perception, knowledge, candidate actions, scoring, commitment, execution, and interruption.
- [ ] Add needs-based priorities and prevent social / curiosity loops from overriding survival.
- [ ] Improve communication with explicit intent, context, memory, and knowledge transfer.
- [ ] Add individual personality, skills, learning, experimentation, teaching, and rumours.
- [ ] Add long-term goals and personal history.
- **Exit gate:** agents act on what they know, can explain their goals in inspection, and remain viable under stress tests.

## Phase 3 — Survival and ecology
- [ ] Add actual plant species, growth stages, seeds, reproduction, dormancy, and seasonal response.
- [ ] Add wildlife species, habitats, movement, reproduction, mortality, and food webs.
- [ ] Add water access, temperature, shelter, fire, warmth, and weather exposure.
- [ ] Balance hunger, energy, health, rest, bathroom, mood, stress, and social needs.
- [ ] Ensure harvesting and hunting remove real resources; regrowth and populations obey conservation rules.
- **Exit gate:** a multi-season simulation has stable, explainable ecological and survival outcomes.

## Phase 4 — Construction and settlement
- [ ] Add resource processing, primitive tools, recipes, and skill prerequisites.
- [ ] Add construction plans that consume time, labour, and materials.
- [ ] Add shelters, storage, fire sites, farms, paths, and shared work.
- [ ] Add households, cooperation, specialization, and settlement formation.
- **Exit gate:** settlements emerge from needs and available resources rather than prebuilt decoration.

## Phase 5 — Families, economy, and civilization
- [ ] Add relationships, courtship, marriage, households, reproduction, aging, and generations.
- [ ] Add production, inventories, storage, transport, trade, and scarcity.
- [ ] Add shared knowledge, institutions, culture, leadership, law, diplomacy, and conflict.
- [ ] Add durable world history, chronicles, migrations, disasters, and political change.
- [ ] Add technology progression from observed and taught prerequisites.
- **Exit gate:** distinct communities can develop, interact, and change over generations.

## Phase 6 — Player RPG
- [ ] Add player identity, movement, survival, inventory, skills, crafting, and equipment.
- [ ] Add exploration, quests, combat, trade, factions, and meaningful world interactions.
- [ ] Ensure NPC simulation continues independently of player presence.
- **Exit gate:** player actions use the same world rules and resource economy as NPCs.

## Phase 7 — Presentation and World Studio
- [ ] Establish shared simulation data contracts for all renderers.
- [ ] Add polished 2D and isometric views.
- [ ] Add 3D voxel-like terrain, natural movement, buildings, roofs, windows, and interiors.
- [ ] Add asset import, animation, entity inspectors, and debugging tools.
- [ ] Build World Studio for terrain, entities, rules, and scenario editing.
- **Exit gate:** changing view does not change simulation state; edits are validated, saved, and reproducible.

## Ongoing engineering requirements
- [ ] Versioned, validated saves and migrations.
- [ ] Deterministic simulation and time-skip parity tests.
- [ ] Performance budgets and scale tests.
- [ ] Mobile and desktop usability.
- [ ] Accessibility and clear inspection/debugging.
- [ ] Release verification and progress logging for every milestone.
