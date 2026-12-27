# QA Audit — The Living World (Prototype 001)

**Audit baseline:** `main` at `5167089265967b13e88681879fe019b1fa403954` (2026-12-20).  
**Scope:** repository source, design/status documents, current automated harness and GitHub Actions configuration.  
**Important limitation:** this audit used source inspection and the existing Node VM gameplay harness. It did not establish a real interactive browser session, browser console trace, device performance profile, or current deployed-page verification.

## Confirmed implemented prototype systems

- Seeded top-down terrain generation (water, sand, stone, forest, grass).
- Finite plant/stone resource nodes.
- Four initial autonomous people with hunger, energy, warmth, health, social need, personality traits, local perception and known-place memory.
- Basic exploration, foraging, stone collection, eating, resting and social knowledge/location sharing.
- Basic chronicle, discoveries, pause/speed controls, day/year skip buttons.
- Browser-local save/load and autosave.
- Canvas map and person inspector.
- Node-based VM tests for seed reproducibility, no free communal food, elapsed-time aging and resource/inventory persistence.

## Confirmed gaps and defects

1. **Calendar mismatch:** the UI displayed four seasons cycling every 30 days (a 120-day seasonal loop), while year skip and age calculations used 365 days. The game design calls for a 360-day year. This patch aligns the calendar to four 90-day seasons and year skip/age to 360 days.
2. **Fast-forward fidelity:** multi-day skips use a separate coarse daily approximation rather than running the normal 10-minute simulation step. It does not reproduce movement, goal selection, gathering, conversations or discoveries at normal cadence. The dashboard explicitly does not claim this is solved.
3. **No sleep schedule:** energy is restored by the generic resting action; there is no verified day/night sleep routine or sleep need/action cycle.
4. **Weather and seasons are shallow:** weather changes weekly; seasonal labels do not yet drive a full climate/ecology model.
5. **Warmth response is incomplete:** people can select a warmth goal but no fire/shelter system currently provides warmth.
6. **No verified births, child development, relationships-to-family progression, construction, farming, wildlife, settlements, technology or civilization emergence** in this master prototype.
7. **Persistence is version 1 only:** basic save/load exists, but schema migrations, robust partial/corrupt-save recovery and compatibility coverage are not complete.
8. **Browser playtest and deployment verification remain outstanding.** CI success proves the configured checks, not full gameplay correctness.

## Changes in this QA pass

- Added an in-game live integrity panel for map shape/tile validity, NPC need bounds, unique person IDs, resource bounds and save/load function availability.
- Corrected the calendar to a 360-day year with four 90-day seasons; year skip and fast-forward aging now use the same 360-day basis.
- Added regression coverage for calendar consistency and health diagnostics.
- Enabled pull-request CI so proposed changes can be tested before merge.

## Verification boundaries

The five live dashboard checks are integrity checks, not a feature-completion score. They do not validate NPC intelligence quality, real browser rendering, simulation fidelity, births, civilization progression or performance. Those remain explicit future test targets.
