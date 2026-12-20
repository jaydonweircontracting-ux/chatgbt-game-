# Master Game Design Document

## High concept

A persistent living-world sandbox RPG and civilization simulator. The world begins as wilderness and develops through ecological processes, individual decisions, learning, cooperation, conflict and generations. The player can enter and shape this world without being its sole cause.

## Pillars

- **A world that lives:** geography, climate, ecosystems and resources form coherent systems.
- **People, not props:** NPCs have identity, needs, traits, memory, relationships and agency.
- **Emergent civilization:** camps, homes, farms, trades, settlements and kingdoms arise from actual population and resource conditions.
- **Knowledge has a cause:** discoveries spread through observation, experimentation, teaching and records.
- **History matters:** births, deaths, inventions, migrations, disasters and political events leave durable records.
- **Player freedom:** explore, survive, craft, trade, build, fight, cooperate, lead or simply observe.
- **One simulation, multiple views:** 2D, 2.5D and 3D are presentations of shared world data, not separate worlds.

## World generation

Seeded generation must produce reproducible geography. Elevation, drainage, climate, soil, water and latitude determine biomes and resource suitability. Rivers must follow drainage rather than arbitrary decorative paths. World generation is separate from ongoing simulation so a save never regenerates its geography.

## Ecology

Plants have species-specific growth, reproduction and environmental tolerances. Wildlife populations need habitat, food, water, reproduction, mortality and predator/prey relationships. Gathering and hunting remove actual resources. Regrowth takes time.

## People

Each person has a stable ID, name, age, body/health state, personality, skills, needs, inventory, memories, relationships, knowledge, current goal and personal history. Decisions are selected from available actions using urgency, utility, personality, knowledge, risk and social context. Critical survival needs interrupt low-priority social activity. Avoid repetitive conversation loops and impossible actions.

## Learning and technology

Knowledge is distinct from globally unlocked technology. A person or community must acquire prerequisites through observation, experimentation, teaching, practice or records. Crafting requires recipes, skills, tools, facilities and physical materials. Communities can develop at different rates and exchange knowledge through contact and trade.

## Civilization

Settlement growth is bottom-up: people need reasons and resources to cooperate, build, store food and specialize. Construction consumes time and materials. Production creates goods from inputs. Storage, transport and trade move real goods. Families, households, leadership, law, culture, diplomacy and warfare emerge as later layers.

## Player RPG

The player shares the world rules and can explore, gather, hunt, craft, build, trade, fight, learn skills, join communities and influence politics. NPCs continue their lives when the player is elsewhere.

## Time

The simulation supports normal play time and explicit accelerated simulation. Long skips must advance all systems through deterministic, documented coarse-grained steps; they must not merely change the displayed year. Births, deaths, resource flows, aging, weather and historical events must remain internally consistent.

## Presentation and tools

The long-term target includes readable 2D, isometric/2.5D and 3D views, a voxel-like 3D terrain presentation, natural character movement, coherent buildings and interiors, asset import, world editing and entity inspection.

## Non-goals for the first milestone

Do not attempt full 3D, a complete technology tree, warfare, thousands of detailed agents, multiplayer or a massive editor before the core world loop is reliable. Build vertical slices and validate them.


## First physical resource loop

Forest and stone tiles seed finite, spatially located resource nodes. A person must first perceive a location, travel there, and reach the node before gathering. Plant nodes yield berries into that person's inventory and deplete when harvested; plants regrow gradually over simulation time. Stone nodes yield stone into personal inventory and deplete. Eating consumes carried berries before shared food stores. Resource quantities persist in saves. This is the first vertical slice toward actual ecology and crafting; it is not yet a full species-level plant simulation.
