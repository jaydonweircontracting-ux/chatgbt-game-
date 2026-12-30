# NPC Prompt Library and Development Directives

Prepared 2026-12-29. This file preserves recoverable prompt intent and exact named technical directives. Items labelled “reconstructed” are not claimed to be verbatim original chat text.

## 1. NPC fluent conversation prompt — recovered requirements (2026-12-20)

**Status:** USER REQUIREMENTS RECOVERED; verbatim original full prompt not available in current context.

NPCs must:
- Introduce themselves when meeting someone for the first time.
- Choose greetings based on their current mood, personality and values; a greeting may be warm, neutral, blunt, rude or rejecting.
- Respond to what was actually said, not select unrelated canned dialogue.
- Remember who they met, what was said, topics, promises, discoveries and meaningful details.
- Have individual personalities, opinions, interests, emotions, goals and lived experiences.
- Discuss life, events, experiences, discoveries, resources, trade and travel.
- Propose adventures, trading or cooperation when context and relationship make sense.
- Develop friendships, trust, rivalries and other relationship changes.
- Build romantic relationships, marry and have children when the world/simulation rules permit.
- Save conversation history and relationship changes.
- Use survival needs as higher priority than optional social interaction.
- Avoid random repetitive phrase pools. The requirement is a genuine autonomous social simulation, not “more random dialogue.”

Recovered original user examples included greetings such as “hi” or “hello” depending on mood and values, possible rejection (“fuck off”), natural follow-ups such as “what's your problem” / “what's up”, self-introduction, asking to adventure together or trade. Those are examples of behavioural range, not fixed mandatory lines.

## 2. Follow-up conversation prompt — recovered 2026-12-26

A later revision sharpened the requirements:
- Introduce themselves on first meeting.
- Make conversation natural and meaningful.
- Remember meetings, topics and details.
- Reflect personalities, opinions, interests and emotions.
- Discuss life, experiences, discoveries and events.
- Develop friendships, trust and rivalries.
- Share and learn information.
- Recognize people they already know.
- Continue from actual replies.
- Persist conversations and relationships.
- Do not just add more random dialogue; build a genuine autonomous social simulation.

This is a faithful reconstruction from the retrieved conversation summary, not a verbatim transcript.

## 3. Muse / cognition prompt requirements — recovered 2026-12-20

The instruction was to connect existing memory, intelligence, thought, emotion and independent decision-making rather than treating 1–10 status bars as the entire brain.

Existing foundations named in the historical discussion:
- `remember()`
- `pairTalkMemory()`
- `recordSpoken()`
- `think()`
- `discover()`
- `relationships`
- `personality`
- `intelligence/language progression`

The known limitation at that point was reliance on procedural phrase pools. The desired change was to connect the existing foundations into coherent cognition and context-aware conversation, not replace them with another dialogue generator.

## 4. NPC Behavior V2 brain architecture prompt — recovered 2026-12-27

**USER CONSTRAINT:** Keep the project in a single `index.html`; no external APIs or dependencies; preserve saves and existing game systems. Exact build/test/deployment evidence is required.

Named existing functions:
- `ensureBrain()`
- `ensureMind()`
- `brainTick()`
- `mindTick()`
- `internalThought()`
- `dream()`

Proposed target pipeline and names:
- `p.brain` data schema
- `cognitiveTick(...)`
- `CognitiveSystems`
- `updateNPCMind(...)`
- `conversationTick(...)`
- event-log schema
- dialogue state
- reasoning record
- test record

**Important:** These names and schema were proposed in the directive. Do not assume all were implemented. The retrieved conversation explicitly classified the #0433–#0482 build roadmap and associated schemas/acceptance tests as targets, not proof of completed work.

### Core cognition requirements
- Decisions should be grounded in actual perceived facts, needs, memories and experience.
- NPCs should not know hidden world state.
- Learning/discovery should result from observation, experimentation, teaching, conversation or records.
- Beliefs should update when evidence changes.
- NPCs should be able to explain decisions through their actual reasoning/state, not fabricated inspector text.
- Survival needs outrank optional socializing, curiosity and idle activity.
- Keep memory and events persistent and tied to stable identities.
- Preserve current save compatibility through explicit migration.

## 5. Knowledge/discovery directive — recovered user constraint 2026-12-28

No philosophical questions or scripted philosophical answers. NPCs should discover through actual simulation experiments, observations, memory, belief updates and teaching. This is a hard design constraint.

## 6. Multi-conversation and exactly-once requirements — recovered 2026-12-27

Recovered user requirements:
- Preserve complete progress board.
- Support parallel NPC conversations.
- Exactly-once event handling.
- Determinism.
- Benchmarks.
- Death attribution.
- Memory persistence.
- Construction provenance.
- Report implementation, unit tests, integration tests, browser/gameplay tests and deployment separately.
- Never inflate completion percentages.

Historical result:
- BUILD #0313 commit `7c9694d`: nine coordination documents created under `development/coordination/`; parallel conversations remained 0%.
- BUILD #0314 commit `a5dfb3e`: `convos[]`, up to three exclusive simultaneous sessions; browser-tested 3 pairs / 8 seconds / 0 errors. All conversations were “nature”; transcripts, knowledge exchange, memories, interruptions, save/load and longer stability were unverified. Parallel conversations were reported at 60%, not complete.

## 7. Permanent ChatGPT ↔ Muse coordination files — recovered 2026-12-27

Required documents:
- `CHATGPT_HANDOFF.md`
- `CHATGPT_DIRECTIVES.md`
- `DEVELOPMENT_ROADMAP.md`
- `PROGRESS_TRACKER.md`
- `BUILD_HISTORY.md`
- `SYSTEM_ARCHITECTURE.md`
- `KNOWN_ISSUES.md`
- `TEST_EVIDENCE.md`
- `CODE_REVIEW_QUEUE.md`

Each handoff should include relevant code/diffs, function and file locations, errors/traces, tests and deployment evidence. Mark major decisions **CHATGPT DECISION REQUIRED**. The nine coordination docs were reported created in BUILD #0313.

## 8. Autonomous development / AI Development Studio prompt — recovered 2026-12-27

The desired agents:
1. Observe existing game systems and source.
2. Identify defects, opportunities and reusable systems.
3. Propose changes with reasons and risks.
4. Implement in isolated branches.
5. Run tests and simulation benchmarks.
6. Simulate long-term outcomes, including 100- and 1,000-year scenarios where relevant.
7. Compare or debate alternative designs.
8. Roll back failed experiments.
9. Integrate validated reusable systems into game repositories.
10. Update progress boards, build history, architecture and test evidence.
11. Respect scoped approvals; user wants the ability to authorize longer bounded work sessions (8–10 hours), while deployment/spending/destructive operations remain controlled by explicit permission tiers.

## 9. Adventure execution / recovery protocol — exact repository document

See [`docs/RECOVERY_PROTOCOL.md`](https://github.com/jaydonweircontracting-ux/Adventure-game-/blob/main/docs/RECOVERY_PROTOCOL.md).

Its protocol is **OBSERVE → EXECUTE → VERIFY → DIAGNOSE → RECOVER → RETRY**:
- Stop repeating an identical failed edit.
- Capture the complete error.
- Reread current file context.
- Reconstruct the patch against current contents.
- Retry precisely, max three attempts per strategy.
- Diagnose build/test failures; rerun exact failing test and regressions.
- Never weaken assertions to manufacture passes.
- Inspect Git status/diffs on Git failures; never force-push shared history to mask divergence.
- Verify the commit exists and remote push is confirmed.
- Recovery is a documented workflow, not a persistent daemon/runtime hook.

## 10. Additional prompt history still to recover

The project conversation history references additional development prompts for:
- RuneScape-style Examine system (video reference: https://youtu.be/Y0SABOeTKzI?si=qY-gcKmP9hEvvatm).
- WFC world / town / dungeon generation.
- A-life ecology, species, populations, migration, traits and food webs.
- Combat repairs and goat behaviour.
- Housing, bed assignment, NPC schedules and interior anchors.
- World generation, river/shoreline fixes, terrain and voxel presentation.
- Asset Studio and sprite/3D asset pipeline.
- Performance, chunk culling, caching, LOD and simulation scaling.
- AI agents, Muse bridge, REA reverse engineering and autonomous test loops.

Their full verbatim prompt revisions are not present in the currently retrieved conversation context. Do not invent exact wording; add them as exact excerpts only when recovered from the source conversation or repository file.