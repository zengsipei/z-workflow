# Babysit

Recommended when one pull request or a stack is driven toward merge-ready: conflicts, review threads,
and checks.

1. Declare the mode from the request before the first read, and only these four exist: drive to
   merge-ready, background triage, threads only, or one status check. An undeclared request defaults to
   drive, and a documentation-only change gets one status check. Done when the mode is the first line of
   the reply.
2. Resolve the capability `pr-babysit` against `../references/capabilities.md`. Installed: read that file
   at the path it resolved to and follow it as written, including its own stop conditions for the mode
   declared in step 1. Missing: make one status read of the repo's forge and say in the reply that the
   watch loop was not available. Done when the layer that won is named.
3. Resolve the forge names against the second table of the same file: `gh` and `origin pr` are the forge
   the target repo records in `docs/agents/issue-tracker.md`. A repo with no recorded forge skips the
   forge step with that reason rather than assuming one. Done when the forge in use is named.
4. Work the frontier and nothing above it: the lowest unmerged change in the stack, until it merges.
   Threads higher in the stack are read and batched, never fixed at the cost of the frontier's checks.
   Done when the change being worked is the frontier.
5. Batch every known fix into one push, then rearm the watch, and give a failure that looks like
   infrastructure one fresh build. A second identical failure is read rather than retried again, and a
   failure in code the change never touched means a stale base. Done when every retry has a reason.
6. Stop at the human's line: an owner approval is a wait, and a merge is the operator's to authorize.
   Report what is waiting and keep working the rest. Done when nothing in the reply asks the reviewer to
   merge on the route's behalf.

Reply: the mode declared, the layer and forge resolved, the frontier and its state, the push and its
result, what is waiting on the operator, and every skipped step with its reason.
