# Master Game Design Document — The Living World

**Status:** Permanent product vision and design authority  
**Master repository:** `jaydonweircontracting-ux/chatgbt-game-`  
**Core promise:** One world. Countless lives. Thousands of years of history.

## 1. High concept

The Living World is a persistent living-world sandbox RPG and civilization simulator. It combines the depth of a civilization simulator, the freedom of a sandbox, the systemic pressures of survival and life simulation, and the presentation and exploration of a 3D RPG.

The world begins with geography, nature and primitive life. It develops through ecological processes, individual decisions, discovery, cooperation, conflict and generations. Over time it can produce families, settlements, economies, cultures, technologies, political powers and kingdoms. The player enters and shapes this world but is not the centre of it: the world must continue living when the player is absent.

This is not a collection of disconnected game modes. Geography affects ecology; ecology affects resources and survival; people affect one another; knowledge changes what communities can produce; production supports settlement growth; settlements create political and cultural history; the player participates in those same systems.

**Design north star:** a world that creates its own stories because people and nature interact through understandable, persistent systems—not merely through scripted events or decorative animations.

## 2. The four source projects and their roles

These projects are related parts of one larger concept, not four unrelated games. Their code and design work must be preserved and integrated deliberately.

| Project | Intended role | Boundary |
|---|---|---|
| **The Long Run** | Authoritative world and civilization simulation foundation: geography, climate, hydrology, ecology, people, discoveries, families, settlements and long-run history. | Owns world facts and simulation time. Do not create a competing world simulation elsewhere. |
| **Adventure** | Full player-facing RPG and 3D exploration/presentation environment: player, combat, survival, equipment, buildings, creatures, quests and adventure. | Consumes shared world state through interfaces; its renderer must not become a second authority for terrain, NPCs or time. |
| **Hollowvale** | Original 2D character/adventure experience and a separate adventure entry point, with its existing code and identity preserved. | Keep its original code isolated while connecting through adapters to the authoritative world; do not duplicate terrain, vegetation, wildlife or clock systems. |
| **NPC Behavior** | Intelligence laboratory for experimenting with individual cognition, communication, needs, emotions, memory, learning and decision-making. | A testbed, not a second production brain. Promote proven behaviour into the shared People simulation through defined interfaces and tests. |

The master repository coordinates the overall design, architecture, integration contracts, acceptance tests and development history. Existing source repositories should remain intact. Reuse and port working systems; do not blindly merge repositories or rewrite functioning systems without evidence and a migration plan.

### Project integration principle

There must be one authoritative world state, one simulation clock, one persistent identity model and one source of truth for geography, ecology, people and civilization. Adventure, Hollowvale and other presentation modes are clients/adapters over that shared simulation. NPC Behavior is an experimental environment whose validated improvements are transferred into the authoritative People system.

## 3. The planet and coherent world generation

The map must be a believable connected geography, not random decorative placement.

### Geography
- Continents, coastlines, islands and oceans.
- Tectonic plates, mountain systems and geological formations.
- Elevation with hills, ridges, valleys, cliffs, plateaus and plains.
- Drainage networks: highland river sources, downhill flow, tributaries, watersheds, lakes, ponds and wetlands.
- Underground strata, caves where supported, and mineral/ore deposits.

### Climate and biomes
- Temperature influenced by latitude, altitude and season.
- Rainfall, humidity, wind, storms and weather.
- Soil, moisture, fertility and drainage.
- Forests, grasslands, deserts, tundra, snow, wetlands and transitional regions.
- Seasonal change and region-specific environmental conditions.

### Connected causal systems
World systems must influence one another. Mountains affect rainfall and temperature; rainfall and elevation determine drainage; water and soil influence vegetation; vegetation creates habitat and food; habitat supports wildlife; water, fertility, safety and resources influence where people travel and settle.

### Deterministic generation
A seed must reproduce the same initial geography for a given generator version. Changing the seed must change actual geography—continents, rivers, biomes, vegetation and resource distribution—not merely a displayed seed label. After generation, the world evolves through simulation; it must not regenerate its foundations during ordinary play.

### Long-term environmental change
Over centuries, rivers may migrate, lakes and wetlands may change, forests spread or decline, soils gain or lose fertility, species migrate or become isolated, and disasters may reshape regions. Geological and environmental processes should be introduced in stages with conservation rules, bounded rates and reproducible tests. The REA (Reverse Engineer Anything) research effort is relevant to studying terrain formation, tectonics, erosion, hydrology, biomes, seasons and planetary development; it is a research aid, not a substitute for validated implementation.

## 4. Living ecology

Nature operates independently of the player and is part of the simulation rather than decoration.

### Vegetation
Plants have species-specific environmental requirements and life stages: seed, sprout, growing, mature, declining and dead. Include trees, bushes, grasses, flowers, fruit trees, mushrooms and crops. Plants spread, compete, regrow and respond to climate, soil, moisture, disturbance, harvesting and seasons. Harvesting must change actual finite resources; resources must not magically appear in inventories.

### Wildlife
Intended ecosystem includes herbivores (deer, elk, rabbits, boars), predators (wolves, foxes, bears), and other life (birds, fish, insects and rare small creatures such as ladybugs). Animals have identities or population cohorts as appropriate, needs, habitats and behaviours: forage, drink, rest, shelter, flee, hunt, reproduce, age and die. Predator/prey and habitat/resource populations influence each other. Later systems include domestication, livestock, husbandry, hunting, fishing and shepherding.

Simulation detail must scale with distance and importance: nearby animals can be simulated individually; distant populations can be represented in regional cohorts while preserving plausible totals and events.

## 5. Individual people and the NPC brain

NPCs are people with lives, not pathing props. They must be distinguishable, inspectable and able to act without player commands.

### Identity and life history
Each person should support a persistent identity, first and last name, age, gender, appearance, personality, intelligence and practical abilities, skills and experience, family and relationships, memories, discoveries, knowledge, current goals and personal history. Traits should influence behaviour without making it deterministic or reducing a person to a single stat.

### Needs and survival
Core needs include hunger, thirst, warmth, energy/sleep, bathroom, safety, social connection and knowledge/curiosity. People seek food and water, gather or produce supplies, rest, use shelter or fire in cold conditions, relieve themselves periodically, avoid threats and explore when safe. Critical survival and safety needs must interrupt optional conversation or curiosity. Social needs remain meaningful but must not trap people in endless conversations while they starve or face danger.

### Emotion and personality
Support happiness, sadness, fear, confidence, curiosity, loneliness, anger, stress, hope, empathy and ambition as the model matures. Decisions should reflect personality, current needs, relationships, abilities and recent events. Two people can react differently to the same event. Grief, fear, trust and stress should have understandable causes and behavioural consequences rather than arbitrary mood changes.

### Perception, communication and memory
People perceive only what they can reasonably observe or learn. They approach and talk, initiate and end conversations, exchange information, remember interactions, form friendships and grudges, recognize family and acquaintances, teach, learn and spread rumours. Information has provenance: a discovery does not become universal knowledge instantly. People learn through direct observation, experimentation, teaching, apprenticeship, conversation, books and records. Memories should be inspectable, consequential and selectively retained.

### Inspectable minds
The player/developer should be able to inspect a person's current needs, thoughts or decision rationale, goals, memories, known places, relationships, skills, knowledge and recent events. Explanations should be grounded in the actual decision system, not fabricated flavour text.

## 6. Learning, discovery and technology

Technology is a causal progression, not a timer-based unlock list. A community needs the relevant knowledge, materials, tools, skills, labour and production processes. Discoveries arise through observation, experimentation, problem-solving, teaching and accumulated practice. Different people and communities can develop at different rates; knowledge spreads through actual contact and records.

Intended broad progression:
1. **Primitive survival:** gathering food, finding water, collecting wood and stone, learning the local environment.
2. **Shelter and fire:** fire, cooking, warmth, camps, tents and primitive shelters.
3. **Tools and craftsmanship:** stone and wooden tools, hunting equipment, basic construction.
4. **Agriculture and permanent settlements:** planting, farming, harvesting, granaries, storage, homes and specialized work.
5. **Metalworking:** ore identification, mining, smelting, copper, bronze, iron and steel.
6. **Advanced civilization:** writing, books, roads, bridges, boats, trade, markets, governance, kingdoms, military and diplomacy.
7. **Later eras:** mathematics, navigation, mechanics, engines, electricity, automobiles, aircraft and advanced industry.

These are design horizons, not a promise that every era will be present in the first playable release. Each technology must have explicit prerequisites and production chains. For example, iron equipment requires accessible ore, knowledge of extraction and smelting, fuel, facilities, skilled labour and time.

## 7. Construction, households and settlements

Settlements emerge from people and material conditions. Do not spawn fully formed villages, bridges, docks, roads, ships or towns merely because a map generator placed a settlement marker.

A plausible progression is: individuals meet and cooperate; temporary camps form; shelters are built; resources are gathered and stored; food production and specialized work develop; households and families grow; permanent homes and shared facilities emerge; settlements develop leadership and institutions; multiple settlements form larger political entities.

Construction takes time, labour, materials, tools, knowledge and suitable sites. Buildings have actual states, inventories and functions. A granary stores produced food; a workshop consumes inputs and produces goods; a home provides shelter. Buildings and infrastructure must not be empty visual props.

### Families and generations
Support parents, children, births, aging, childhood, adulthood, family relationships, inherited traits where appropriate, death, lineage and generational knowledge. Children grow within communities and gradually become independent. Population change must follow actual births, deaths, migration and resource constraints.

### Jobs and production
Intended roles include farmers, hunters, gatherers, builders, miners, blacksmiths, merchants, fishermen, shepherds, soldiers, researchers and teachers. Jobs must connect to real production: farmers produce food; blacksmiths consume metal and fuel to manufacture tools; merchants transport and exchange goods. Resource accounting must be traceable; no magical inventory creation.

## 8. Economies, culture and political civilization

Communities develop from population, production, shared knowledge and institutions.

### Economy
Support inventories, storage, production recipes, labour, transport, exchange, markets, trade routes, scarcity, supply and demand as systems mature. Goods must move through the world and be consumed or stored. Prices and wealth should reflect actual conditions rather than exist as decorative numbers.

### Culture and knowledge
Culture emerges from shared language, practices, beliefs, technologies, stories, institutions and historical experience. Knowledge spreads through observation, experimentation, teaching, apprenticeship, conversation, rumours, written records, books and libraries. Books and archives should preserve actual discoveries and events with authorship, dates and provenance where feasible.

### Kingdoms and politics
Political entities should emerge from established settlements and populations. Support leaders, succession, territory, identity, diplomacy, alliances, rivalries, conflict, warfare, recruitment, equipment, supply, stability and internal problems. Military forces require actual people, training, equipment, food and logistics. War must not be a detached counter update.

Existing Long Run work may already include early families, kingdoms, rulers, citizen levies, companies and border conflicts. Each such system must be checked against source code and tests before being described as complete. Markets, governance depth and advanced military logistics remain explicit development areas until verified.

## 9. History and persistent world memory

The world should preserve its own story. A player returning after centuries should be able to investigate founders, discoveries, inventions, families, migrations, wars, rulers, disasters, trade, settlement growth and collapse, and the spread of technologies.

Maintain a durable event/chronicle system with time, location, actors, causes and consequences where available. Distinguish observed facts, rumours and uncertain accounts. Family lineages, settlement histories, political histories, books and libraries should reference persistent identities and events. A world that has evolved for a thousand years must retain its meaningful history after save/load.

## 10. Player-facing sandbox RPG

Adventure is the primary full 3D player-facing RPG direction. The player lives inside the same world as simulated people and societies.

Intended gameplay includes character creation, exploration, survival, gathering, hunting, crafting, building, combat, inventory, equipment, skills, progression, trading, quests, dungeons, mounts and transport, NPC interaction, joining or founding settlements, and participating in kingdoms and conflicts. The player may live as an ordinary person, artisan, trader, adventurer, warrior or leader.

The world must not pause its independent social and ecological life simply because the player is elsewhere. Player actions should use the same resources, knowledge, production, combat and social rules as NPC actions wherever practical.

### Presentation direction
- **3D:** genuine 3D world with blocky/voxel-like terrain, actual elevation and depth, recognizable buildings with roofs, walls, doors, windows and interiors, and responsive non-grid movement.
- **2.5D/isometric:** readable angled presentation over the same world state.
- **2D:** traditional top-down or side-oriented adventure presentation where appropriate.

These are renderers/presentation modes, not separate simulation worlds. Visual inspirations include RuneScape (open-world exploration and professions), Stardew Valley (living environments and community), Project Zomboid (survival systems), Songs of Syx (population and civilization), WorldBox (autonomous worlds) and Daggerfall (expansive exploration). These are design references, not assets or systems to copy.

## 11. Time and simulation scale

Time is a foundational system shared by all simulation domains. Player-facing time includes day/night, weather, temperature, seasons, sleep and daily schedules. Civilization time includes days, months, years, aging, generations, technology, settlement growth and historical events.

Testing and observation controls should support short increments and large skips, including 1, 100 and 1,000 years where the simulation can safely support them. A time skip must advance all relevant systems consistently; it cannot merely change the displayed year. Population, births, deaths, ecology, resource production, technology, construction and history must be accounted for.

Use scheduled system cadences and deterministic fast-forward strategies. Coarse simulation is acceptable only when its approximation is documented, bounded and tested against expected outcomes. Never label an approximate year skip as a fully faithful simulation.

## 12. World Studio and creation tools

The project also aims to become a game/world creation environment inspired by RPG Maker, RollerCoaster Tycoon, Stardew Valley and Project Zomboid. The tools should let creators edit world data through supported interfaces rather than rewriting game systems for every change.

Intended tools:
- World Editor and terrain sculpting.
- Biome, soil and resource painting.
- River, lake and water editing.
- Building, object and vegetation placement.
- NPC and creature creation.
- Character, sprite and animation editing.
- 3D asset importing and preview.
- Simulation controls, inspectors, debug overlays and profiling.
- Save/load, export/import and validation.

The asset pipeline should support FBX, GLB/glTF and OBJ with reliable previews, material handling, scale, orientation, animation and error reporting. World Studio is a later major phase; it must operate on the same authoritative world data and obey validation rules.

## 13. Technical architecture and integration rules

The target architecture has one authoritative world engine and clear bounded systems:
- **Core:** IDs, seeded RNG, simulation clock, scheduler, event log/bus, commands, serialization and schema validation.
- **World:** planet/map, terrain, elevation, hydrology, climate, soil, biomes and resources.
- **Ecology:** vegetation, wildlife, habitats and food webs.
- **People:** identity, perception, needs, decision-making, memory, relationships, skills and learning.
- **Society:** households, construction, jobs, production, storage, trade, settlements, culture and governance.
- **Player/RPG:** player state, movement, survival, inventory, crafting, combat, quests and progression.
- **Presentation adapters:** 2D, isometric/2.5D and 3D renderers.
- **Tools:** World Studio, inspectors, debugging, import/export and profiling.
- **Persistence:** versioned world snapshots, entity identities, inventories, buildings, discoveries, family trees, political state and history.

Renderers and UI are projections that issue commands; they do not own duplicate world facts. Use adapters/interfaces to connect legacy projects. Preserve original code where possible and migrate in tested increments. The current prototype may remain a single-file proof of concept until gameplay behaviour is covered by tests; do not perform a large refactor merely for folder aesthetics.

### Performance and simulation levels
- **Near/player-relevant:** detailed individual simulation and frequent updates.
- **Regional:** simplified individual or group behaviour at lower cadence.
- **Distant:** aggregated populations, production and events.
- **Historical:** summarized outcomes and durable records.

Level-of-detail transitions must conserve or reconcile population, resources and important identities/events. Important characters and events must not silently vanish when moving between simulation levels.

### Persistence
World seed and generated geography, simulation version and clock, entity identities, NPC state, memories, relationships, inventories, plants, wildlife, buildings, settlements, discoveries, political state and chronicle must be saved according to versioned schemas. Save/load must be tested across reloads and migrations. Never silently discard an incompatible save.

## 14. Inspirations and design boundaries

The five connected genre pillars are:
- **Sandbox RPG:** player freedom and exploration.
- **Survival simulation:** needs, weather, resources and danger.
- **Civilization simulation:** settlements, population, economy and kingdoms.
- **Life simulation:** individual people, relationships and generations.
- **World simulation:** geography, ecology and autonomous evolution.

The defining quality is the interaction between these pillars. A farmer's improved crop technique can spread to neighbours, increase food production, support population growth, attract migrants, change a settlement's influence and eventually affect a kingdom. Meanwhile climate, forests, animals and rivers continue to influence those people. The player is another participant in this causal world.

## 15. Development priorities

The intended order is dependency-aware; priorities may overlap only when their foundations are stable.

1. **Unified world foundation:** authoritative state, deterministic generation, geography, hydrology, climate, biomes, resources and persistence.
2. **Intelligent people:** reliable NPC brain, needs, perception, personality, communication, memory, learning and inspectable decisions.
3. **Actual civilization:** construction, farming, storage, production, households, jobs and settlements emerging from individual people.
4. **Long-term evolution:** technology, culture, generations, history, trade, diplomacy, kingdoms and warfare.
5. **Adventure integration:** player, movement, survival, inventory, crafting, combat, quests and presentation adapters.
6. **Complete creation engine:** reliable 2D/2.5D/3D renderers, World Studio, asset pipeline, animation, editing and performance.

## 16. Known risks and mandatory safeguards

1. **Documentation drift:** Adventure documentation may describe different maturity levels. Inspect source and run tests before accepting claims.
2. **Persistence ambiguity:** Long Run documentation may describe social-history persistence while other docs say save/load is absent. Verify each saved subsystem across reloads.
3. **Competing NPC brains:** NPC Behavior is an experimental testbed; The Long Run/shared People system remains authoritative.
4. **Competing world systems:** never run duplicate clocks, terrain, vegetation or wildlife authorities across projects.
5. **Performance:** do not simulate every distant entity at full frequency; implement measured levels of detail.
6. **Lost history:** persistence and schema migration are core requirements, not optional polish.
7. **Feature claims:** planned, partially implemented, prototype, tested and deployed are distinct statuses. A feature is complete only when its acceptance tests pass and its status is backed by evidence.
8. **Risky rewrites:** reuse existing working code; refactor incrementally behind interfaces and regression tests.

## 17. Acceptance standard

For each feature, record: intended behaviour, authoritative owner, dependencies, data model, player/NPC interaction, persistence expectations, unit/integration/regression tests, performance expectations, known limitations and evidence of deployment when applicable.

A feature is not complete merely because it is documented, appears in a mock-up, compiles, or exists in one repository. The completion bar is working behaviour, relevant automated/manual tests, save/load verification where applicable, integration checks and documented results. Large time skips, deterministic generation, resource accounting, autonomous survival, knowledge propagation and multi-renderer consistency require explicit regression coverage.

## 18. Example of the intended emergent experience

A new world begins with wilderness and a handful of people, without prebuilt towns or advanced technology. Over years they learn to gather, find water, make fire, build shelters and cooperate. Some discover farming and tools; families grow and permanent homes appear. Settlements form around useful geography. Other communities develop independently, trade and exchange knowledge. Centuries later, towns and kingdoms may rise, fight, ally, transform or disappear. Their histories, inventions, lineages and ruins remain discoverable. After a thousand years, the player can enter that same persistent world: explore untouched wilderness, live in a village, become a merchant, join an army, found a settlement or observe the simulation.

This is the target experience, not a claim that the current prototype already implements it.

## 19. Source-of-truth and research note

This document consolidates the supplied complete vision, earlier project decisions and repository-level design direction. It is the permanent product blueprint for the master repository. Repository-specific source documents, implementation status, roadmaps and test results remain authoritative for what is actually built. Revisit the source repositories and their code when resolving implementation details; do not infer that every described system is working merely because it appears here.
