---
name: zw-how
description: Explain a subsystem before it changes, covering its entry points, flow, where things live, the gotchas, and where a piece of behaviour belongs.
disable-model-invocation: true
---

# zw-how

Explain a subsystem well enough that the next change can be made without guessing.

## Fires when

The user asks how something works, a nontrivial change is about to start in code nobody has read yet, or the question is where a piece of behaviour belongs. Not for motivation or history; that is a different question.

## Steps

1. State the reading. When the scope is ambiguous, state your interpretation and explore; the user can redirect. Artifact: the question as you read it. Done when the question and the reading are one line.
2. Explain in one pass. One explainer explores the codebase read-only and writes the explanation in the same pass; there are no separate explorers and no second synthesis pass. Artifact: the explanation. Done when one explainer has returned it and no source file was modified.
3. Present the explainer's output, dropping any of these sections that would be empty: Overview, Key Concepts, How It Works, Where Things Live, Gotchas. Light edits for clarity or context from the conversation are fine; do not substantially rewrite it. Done when the explanation is in the reply.
4. Name what a change would touch, in behaviour and interfaces, and stop there. This skill explains; it does not design the change. Done when the reply names the touch points and proposes no design.
5. Keep the explanation when it will be paid for twice: the user asks for it to be kept, or this subsystem is being explained a second time. Write it as an `implemented` Agent Note carrying a `## Scope` section, following `references/persisted-explanation.md`. Untriggered, it stays in the conversation as before. Done when the note exists or the reply says why it was not kept.
6. When a note was kept, print the coverage view with `scripts/coverage.mjs` against the target repo so unclaimed units and notes with no scope are visible. It exits zero whatever it says: a hint, never a gate. Done when the report is in the reply.

## Artifacts

- The explanation in the conversation, by default.
- When step 6 triggers, one note at `<repo>/.agents/notes/implemented/<class>/yyyy-mm-dd-<topic>.md` with a `## Scope` section. Triggers, class choice and id rules: `references/persisted-explanation.md`.
- The coverage report is printed by `scripts/coverage.mjs` and never stored, so no index file exists for two branches to edit at once.

## Done

- The explanation names the entry points, the runtime flow, and where the pieces live.
- Every claim comes from reading the source, not from the naming convention.
- Gotchas are concrete: a coupling, an ordering rule, a hidden global.
- No source file was modified, and the source carries no new comments.
- The explanation does not drift into a design proposal.
- An explanation that will be paid for twice was kept as a note, or the reply says why it was not.
- A kept note carries a `## Scope` section whose ids are directories that exist, and the notes gate exits zero.

## Harness

- DSH: the explanation is one `how-explainer` child through `../zw/references/harness/index.md`, which explores and explains in one pass; a narrow question can be answered inline.
- Claude Code: one Task child with the same brief; a narrow question can be answered inline.
- Codex: use `../zw/references/harness/codex.md` with the same `how-explainer` key; a narrow question can be answered inline.
- agy: use `../zw/references/harness/agy.md` with the same `how-explainer` key; a narrow question can be answered inline.

## Provenance

- Upstream: `cursor/plugins` at commit `3f7f415`, path `pstack/skills/how`.
- Changed: dropped the fixed role names and the spawn mechanics in favour of a harness-neutral step; follows upstream's single read-only explainer that explores and explains in one pass. Kept the five output sections, and added the placement question to Fires when, the explicit stop before designing, and the persisted explanation.
- Persistence added 2026-11-20: an explanation worth paying for twice becomes an `implemented` Agent Note with a `## Scope` free section, and the coverage view is printed by a script rather than stored. The reasoning is in `docs/adr/0008-knowledge-coverage.md`; the tree, the gate and the closed class set stay upstream's, so a tree written here still passes `write-notes-like-deepseek`.
