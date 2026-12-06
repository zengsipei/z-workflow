# Visual parity

Recommended when a reimplementation has to match an existing surface exactly, where equivalence is
proven by image difference rather than by eye.

1. Resolve the capability `visual-parity` against `../references/capabilities.md`. Installed: read that
   file at the path it resolved to and follow it as written. Missing: follow steps 2 to 5 here and say
   the upstream shape did not run. Done when the layer that won is named.
2. Establish the baseline before any migration: a harness that captures the current surface across its
   states. No baseline means no parity claim, so this is a blocking step rather than a follow-up. Done
   when the baseline exists at a named path.
3. State and hold the anti-shortcut rules: no harness edits, no baseline tampering, and no restructuring
   of the component to make a difference pass. A baseline that looks wrong is a stop-and-ask, not an
   edit. Done when they are stated in the reply.
4. Migrate one component at a time, shared primitives first as a blocking phase, and verify each against
   its baseline by image difference on the real surface. A nonzero difference is a fail that is
   investigated rather than accepted. Done when each component has a diff result.
5. Where a difference will not reach zero, the reply says which pixels remain and why, instead of
   reporting parity. Done when no component is reported equal without a zero difference.

6. Open the change with `opening-a-pr`, with the zero-difference result as its evidence. Done when the change is open for review.

Reply: the components migrated, each one's diff result, the baseline path, what remains, and every
skipped step with its reason.
