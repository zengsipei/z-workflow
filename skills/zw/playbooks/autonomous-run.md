# Autonomous run

Recommended when one task is driven to a stated end with no stop for the user along the way.

1. Resolve the capability `autonomous-run` against `../references/capabilities.md`. Installed: read that
   file at the path it resolved to and follow it as written. Missing: run one bounded batch instead and
   say in the reply that the loop procedure was not available. Done when the layer that won is named.
2. Write the exit condition as a checkable predicate before the first iteration: a repro fixed, tests
   green, a pixel difference at zero. Done when a reader can check it without asking what was meant.
3. Name the wake mechanism, or the gap. A watched event (CI, a merge, a ref advancing) gets one
   blocking wait on a background job; iteration to the predicate gets the harness's continuation loop,
   this conversation kept or fresh agents per the adapter. The construct comes from the harness adapter:
   `../references/harness/index.md`. A time-based heartbeat has no equivalent here, so the reply states
   the gap and the user restarts the run. A sleep loop is never the mechanism. Done when the reply names
   the construct and the event it waits on, or the gap it declared.
4. A mid-run discovery that supports the goal is yours: fix it, in its own change, rather than parking it
   or wrapping it in a question. Surface only an irreversible action, a product call no run can settle,
   and a real dead end. Done when nothing reversible was parked for the user.
5. One verifiable unit per iteration, verified before the next: the smallest change the evidence
   justifies, committed when it moves the predicate and reverted when it does not. Done when each
   iteration has its own verification.
6. Record a run-log row per iteration through the `run-log` capability, naming what changed and whether
   the predicate moved. Done when the log has one row per iteration.
7. Stop when the predicate holds. A plateau is not a stop, so pivot the approach and keep going. Never
   relax the predicate to declare victory. Done when the reply states the final predicate value.

Reply: the exit condition and whether it holds, the iterations run, what landed and what was discarded,
the wake mechanism or its gap, and every step skipped with its reason.
