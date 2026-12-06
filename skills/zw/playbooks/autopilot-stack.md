# Autopilot stack

Recommended when a queue of independent changes is built and verified with full autonomy and the
operator lands them.

1. Resolve the capability `autopilot-full` against `../references/capabilities.md` and follow it as
   written, with one step replaced: stop at verified instead of merging. Missing: mark the steps
   `skip: autopilot-full unresolved` and stop. Done when the layer that won is named.
2. Stop at verified. Each item is verified and green at its current head and then handed to the
   operator; after the handoff nobody pushes without the operator's go. Done when the reply lists each
   item's verdict and says which are ready to land.
3. Stack a change only when it builds on another change. Base it on the parent's branch instead of
   trunk, restack what sits above it when the parent's head moves, and keep the verdict of a change
   whose patch the restack leaves unchanged. Done when each stack is named with its base.
4. Keep the rest of the upstream route intact: the grant, the exit predicate, one owner per item, a
   verifier that is not the author, and a run-log row per head. Done when none of those is dropped to
   save a step.

5. Open each item with `opening-a-pr` at its verified head, before the handoff to the operator. Done when each open item names its own head.

Reply: each item with its verdict and its base, what is ready to land, what merged is replaced by what
is ready, the grant, the exit predicate, and every skipped step with its reason.
