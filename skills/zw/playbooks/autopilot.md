# Autopilot

Recommended when a queue of independent pull requests is handed over to run with no human turn
between items.

The procedure is upstream's and is read verbatim; this route adds only what composition changes: the
resolution, the grant, and the exit predicate.

1. Resolve the capability `autopilot-full` against `../references/capabilities.md`. Installed: read that
   file at the path it resolved to and follow it as written, changing no wording. Missing: mark every
   step `skip: autopilot-full unresolved` and stop, because a queue run without that procedure is a
   series of one-shot changes rather than autopilot. Done when the layer that won is named in the reply.
2. Resolve every name the upstream body uses against the second table of the same file before the first
   spawn. A name in neither table is a skipped step carrying its reason. Done when no step names a
   facility this machine cannot supply.
3. State the queue and the grant in the reply before any work: the items the grant covers, the
   approvals it covers, and the items that stop at merge-ready for the operator. The grant is one
   sentence, never a question. Done when both lists exist.
4. Write the exit predicate as a checkable line before the first spawn, for example every queued change
   merged with its own green run at the head it landed on. A plateau is not the predicate, and a
   relaxed predicate is not a pass. Done when the predicate is one line a reader can check.
5. Run one owner per item through `zw-implement`, each off trunk on its own branch and never stacked,
   with the item's ticket, the predicate and the grant in the brief. Done when each item has exactly one
   owner and the reply says which.
6. Verify before a merge on a route the writer did not use: the `independent-verifier` key in
   `../references/harness/index.md`. Green checks alone never authorize a merge. Done when the verifier
   ran on the head that lands, not on an earlier one.
7. Keep a run-log row per iteration through the `run-log` capability, and record every later head in it,
   because the point of the log is that a replaced owner can pick the work up. Done when the log holds
   one row per item per head.

8. Open each item with `opening-a-pr` at the head its verifier ran on. Done when every item that landed a push is open with its own head.

Reply: the resolved layer and the grant, the exit predicate and whether it holds, what merged with the
verification that allowed it, what is still open, and which steps were skipped with their reasons.
