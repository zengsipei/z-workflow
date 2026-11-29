# Orchestrate

Recommended when a standing programme is handed to one session: several days, many changes, dozens of
workers, few human turns.

1. Resolve the capability `orchestrate` against `../references/capabilities.md`. Installed: read that
   file at the path it resolved to and follow it as written. Missing: run the programme as one
   autonomous run under `autonomous-run` and say the programme shape was unavailable. Done when the
   layer that won is named.
2. Fix the topology before the first spawn: one owner per change, a fresh worker per independent task, a
   sub-coordinator only where one area has many workers, three levels at most, about ten in flight, and
   the next worker starting as each one finishes. Done when the topology is one block in the reply.
3. Take one unit all the way through kickoff, owner, verifier and landing before fanning out, so a flaw
   in the kickoff costs one worker instead of fifty. Done when that first unit is closed.
4. Every kickoff names the evidence that proves the work done, the paths the worker may and may not
   write, and the actions it must not take. If the evidence cannot be named, the unit is not scoped.
   Done when each kickoff carries all three.
5. Read the diff or the artifact, never the summary alone. Green checks are an input to a verdict, and a
   verdict covers one head, so a new push needs a new one. Done when each reported verdict names a head.
6. Each change gets a verifier that did not write it, on a different route key. Where the harness cannot
   give a fresh child, the reply says the check was not independent. Done when every landing has one.
7. Judge a worker by its pushes and its forge activity rather than its status text. Replace a stalled
   one by cause, retry twice at most, then drop the unit and replan around it. Done when every worker
   spawned is accounted for as done, replaced or dropped.
8. Ask the user only for a real decision or a blocker: an irreversible action, a product call no
   experiment settles, or a dead end that survived a replan. Rebase mechanics, retries, flakes, review
   triage and whether to keep going never reach them. Done when nothing else was asked.

Reply: what landed against the goal, each change's live state and verdict, what was dropped and why,
the decisions waiting on the user, and which steps were skipped with their reasons.
