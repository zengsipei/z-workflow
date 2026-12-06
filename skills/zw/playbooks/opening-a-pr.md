# Opening a change for review

Recommended at the end of any route that lands work, and invoked as the last step of the routes that do.

1. Resolve the capability `opening-a-pr` against `../references/capabilities.md`. Installed: read that
   file at the path it resolved to and follow it as written. Missing: follow steps 2 to 6 here and say
   the upstream shape did not run. Done when the layer that won is named.
2. Branch off the current base, never off another change, unless the work genuinely builds on one, and
   say which. Done when the base is named.
3. Make the change one verifiable unit: the code, its tests, and the evidence the route gathered. Done
   when the diff holds nothing else.
4. Open the change against the forge the repo records. Title it `type(scope): subject` on a symbol
   the change really moves, and keep the body under 40 lines under these headings in order, dropping
   the ones that are empty: `## Why`, `## What changed`, `## Scope`, `## Tradeoffs`,
   `## Blast Radius`, `## Verification`. Cite the evidence the route gathered rather than asserting
   it. Done when the change is open with that body.
5. Report the head you pushed, because a verdict covers one head and a later push needs a new one. Done
   when the head is in the reply.
6. Hand the change to the route that owns it next: `babysit` to drive it to merge-ready, `ship` to land
   it. Done when the next route is named.

Reply: the change's link, its base, the head, the evidence cited, the route now in force, and every
skipped step with its reason.
