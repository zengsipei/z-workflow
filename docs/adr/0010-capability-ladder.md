# ADR 0010: A route names a capability, and the ladder decides who answers

Status: accepted. Date 2026-11-29.

## Context

The repo calls itself composition and behaves like independence. D2 made vendoring the default for any
capability a route needed, D9 made an installed upstream reference only, and the result was that the
twenty-three shapes cursor pstack ships as playbooks could not run here at all. What arrived instead was
five of them rewritten as short routes, and the other eighteen missing.

The independence promise did not hold either. Vendoring covered three asset trees: the two pstack agent
definitions, the show-me-your-work log helper, and the notes skill with its TypeScript checkers. Every
prose capability was re-authored instead, so an upstream change meant reading a diff and hand-editing a
copy, which is the cost a byte-identical copy was supposed to avoid.

The owner's statement of the goal, 2026-11-29, is the decision this ADR records: all twenty-three shapes
wanted, backward compatible, and composition done by covering and extending rather than by rewriting the
upstream. The two promises are not exclusive. They were made exclusive by choosing which one to apply to
prose, and the wrong one was chosen: prose is the thing a read order composes, and an executable is the
thing only a copy can carry.

## Decision

A route step that needs another publisher names a capability. `references/capabilities.md` holds the
ladder, and `scripts/capabilities.mjs` resolves it:

1. **Local**, a file this skill set ships. First, so a machine with z-workflow alone runs every route the
   spine needs, and so a step written today behaves the same tomorrow.
2. **Installed**, an upstream file read where it sits, verbatim. Nothing is copied, so nothing forks or
   ages, and the upstream's own edits arrive with the next run.
3. **Missing**, the step is written skip with a reason, and the reply names it as a blocker.

The same file holds a second table for the names an upstream body uses, because a body read verbatim
keeps its own vocabulary. A route slash command, a swarm pass, a catch-up report, a forge CLI, all of
them resolve there or are skipped with a reason, and the route rewrites none of it.

Vendoring narrows to a byte-identical asset. D2 and D9 are amended rather than deleted, and their
original reasons survive: the ladder keeps the workflow runnable with nothing installed, because the
local rung is first, and a checker keeps a partial install from reading as a complete one.

## Consequences

- Two routes arrive as the proof of the slice, Autopilot and Babysit, each a short route that resolves a
  capability and degrades with a reason. The remaining sixteen arrive the same way, one file each, with
  no upstream prose copied anywhere.
- The check mode fails on a local path that does not exist, a row that names no path, a row declaring no
  missing step, and a duplicate, so the table cannot rot silently. The list mode answers the other
  question: what does this machine actually have.
- The installed path of a capability is a guess about another package's layout. A moved upstream reads
  as missing rather than as broken, which costs one degraded route instead of a wrong diagnosis.
- A rename upstream still costs one edit: one row in the table, not a copy in every route that used it.
- The repo's own gate grows two steps, and the install contract one named resource and one script.
- Rejected: complete vendoring of every upstream file (makes independence true and composition
  impossible, and multiplies the drift surface); a generated fat pack as the default (a second artifact
  to keep honest, for a machine that may never exist); and a step naming an installed skill directly
  (the collision D3 exists to prevent, back in prose where no prefix can guard it).
