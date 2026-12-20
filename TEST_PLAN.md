# Test Plan and Acceptance Criteria

## Current prototype manual checks

1. Load the page on desktop and mobile; canvas fits without horizontal overflow.
2. Reload with the same default seed; initial terrain and starting people match.
3. Select each person from the map and list; inspector matches the selected identity.
4. Pause stops the clock; resume continues it.
5. Speed cycles 1x, 4x and 16x.
6. One-day and one-year skips complete without freezing the browser.
7. New world produces a different seed and terrain.
8. Create person adds a selectable person.
9. Needs remain finite and within 0–100; dead people disappear from active lists.
10. Save a world, create a new world, then load; seed, terrain, people, needs and chronicle should return to the saved state.
11. Reload the browser and use Load world; the last autosaved state should restore and pause safely.
12. Let nearby people spend time together; conversations should increase social need, build relationship values and share remembered knowledge.
13. People with critical hunger, energy or warmth needs should not initiate conversations.
14. NPCs should commit to a selected goal while travelling instead of rapidly switching between exploration targets.
15. Curiosity should make exploration and inspection more likely, while low hunger, energy or warmth should take priority.
16. People should only discover edible plants when they reach a forest search target; discovery should add food and a memory.
17. After learning foraging, people should use that knowledge when food stores are low.
18. No uncaught browser console errors.

## Automated tests to add before expanding systems

- Seeded RNG reproducibility.
- Terrain generation reproducibility and valid tile types.
- Clock rollover and season progression.
- Need decay, recovery and death boundaries.
- Action preconditions and interruption priorities.
- Food conservation: gathering, eating and storage changes are accounted for.
- Entity ID uniqueness.
- Fast-forward invariants and bounded execution time.
- Save/load round-trip, corrupted-save handling and schema migration.
- Conversation cooldowns, relationship symmetry and knowledge sharing.
- Social need decay and recovery without overriding critical survival priorities.
- Renderer purity: drawing does not alter simulation state.

## Release gates

A feature is not complete because it appears on screen. It must work across relevant edge cases, survive time acceleration, interact correctly with other systems, be documented and pass its regression checks. Do not claim full completion when only a prototype or mock is present.

19. Newly created people begin without known resource locations; they must explore to discover forests, stone and water.
20. NPC perception records only terrain within its local radius and refreshes observations periodically.
21. NPCs select forest and stone targets from their own known-place memory, not from hidden map-wide resources.
22. Save/load preserves each person's known places and observation dates.
23. During a conversation, a person can share a location the other person does not know; the receiver can then use it as a target.
24. Repeated conversations do not duplicate the same known location without limit.

25. Forest tiles create finite berry nodes and stone tiles create finite stone nodes at world generation.
26. NPCs can only harvest a resource node after travelling to its known tile; harvesting reduces that node's amount and increases personal inventory.
27. Eating carried berries consumes one berry before shared food stores are used.
28. Depleted berry nodes regrow over time, including during long skips, without exceeding their maximum amount.
29. Save/load preserves resource-node quantities and each person's berry/stone inventory.

30. New worlds begin with zero communal food; food stores may increase only through a real production or gathering action.
31. Rest restores energy gradually over simulation ticks rather than instantly.
32. Large time skips age living people by elapsed simulation time.
33. Large time skips do not create births or discoveries without their required systems/actions.
34. The same seed reproduces terrain and resource placement; a different seed changes actual terrain.
35. Save/load preserves resource quantities and personal inventories.
