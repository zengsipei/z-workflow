# Multi-phase plan

Recommended when the deliverable is the plan itself: a sequence someone else executes and the operator
audits from evidence.

1. Skip the plan when the change is one or two files with an obvious approach. Say so and stop, because
   a plan that costs more than the change is not a deliverable. Done when the skip is stated.
2. Resolve the capability `multi-phase-plan` against `../references/capabilities.md`. Installed: read
   that file at the path it resolved to and follow it as written, checker included. Missing: write the
   plan from the shape in step 4 and say the upstream checker was unavailable. Done when the layer is
   named.
3. Settle the open questions by prototype before writing, and keep each prototype's branch and result
   as evidence. Ask the operator only about a product or preference call no run can settle. Done when
   no section of the plan waits on an answer that a run could have produced.
4. One section per change, and one change is one verifiable unit with its own evidence: the unit box,
   the live box on the real surface, and the number that would fail. A verification block opens by
   stating that tests alone are not verification. Done when every section carries all three.
5. Name the execution route inside the document: `autopilot` when the run may land its own work,
   `babysit` when the operator lands it, `orchestrate` for a standing programme. Done when a reader
   knows which route runs the plan.
6. Run the checkers the plan names and fix every line they print. Then hand back with the plan's path
   and their output, and stop: execution starts on the operator's explicit go. Done when nothing was
   implemented.

Reply: the plan's path, what it settles, the evidence each section carries, the checker output, the
execution route it names, and what is still open.
