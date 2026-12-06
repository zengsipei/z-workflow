# Agent Note: opening-a-pr becomes zw's terminal hub, and orchestrate leaves with its upstream

Status: implemented

## Problem

Upstream commit `2f87c85` (part of the `3dbd22f..ab87fbc` sync) deleted `pstack/skills/poteto-mode/playbooks/orchestrate.md`
and `pstack/skills/poteto-mode/scripts/check-plan.mjs`. Its content moved nowhere: no other playbook or skill
picked up "a standing programme". That left `z-workflow` with a local route, a capability row and six references
to a shape its source no longer has, and left `opening-a-pr` - the hub with ten inbound edges in the upstream
network - with none in this one.

## Decision

Remove `playbooks/orchestrate.md` and the `orchestrate` capability row, and fix the six references:
`references/playbooks.md` drops the route row and the route count, and its request-matching row for
"run this whole programme, own this migration until it lands" now resolves to `autonomous-run`, with
`autopilot` for a queue. `docs/workflow-dag.md` drops its row and its count. `playbooks/multi-phase-plan.md`
keeps the two execution routes that still exist.

Wire `opening-a-pr` as the terminal hub instead of copying upstream prose. The eight routes that land work
each gain a final step pointing at it: `feature`, `bug-fix`, `refactor`, `visual-parity`,
`perf-issue`, `hillclimb`, `autopilot` and `autopilot-stack`. The route's own step 4 gains the shape the
local rung was missing: `type(scope): subject` title on a symbol the change moves, a body under 40 lines under
`## Why`, `## What changed`, `## Scope`, `## Tradeoffs`, `## Blast Radius`, `## Verification`, dropping
the empty ones.

`show-me-your-work` stays as the `run-log` capability plus the vendored writer. Its format is written in
`zw/references/experiment-log.md`, which already holds both of pstack's tab-separated logs: this repo's
nine-column experiment log and pstack's six-column run log, with their paths and their writer. No
`zw-show-me-your-work` skill is added.

## Alternatives considered

Copy `opening-a-pr.md`'s upstream body verbatim into `playbooks/`. It would make the route complete on a
machine without the upstream.
D2 forbids prose vendoring, and the file changed by 31 lines in this same sync, so a copy would fork and age.
The ladder already answers this: the route reads the installed upstream verbatim and runs its own steps when
the machine has none, so the copy buys nothing on a machine that has the upstream and only drift on one that has
not.

Create `zw-show-me-your-work` as a named skill. It would make the run log discoverable by name.
It would duplicate the prose that `experiment-log.md` already holds and that the capability table already maps,
and a second copy of that prose would not pick up upstream's edits. A named capability plus a vendored checker
is the same discoverability with one source of truth.

Keep `orchestrate` as a permanently missing row, with the route deleted but the capability kept.
A row whose upstream path no longer exists can never resolve on any machine, so it is dead weight that reads
as an unresolved decision. The shape is unreachable, and the reply-matching table says which routes now carry
that intent.

## Consequences

Twenty-four playbooks and twenty-two capabilities ship, and `orchestrate` appears nowhere outside
`.agents/notes` and the reference clone under `refs/`.

`opening-a-pr` now has eight inbound edges locally, matching the direction of the upstream network where
most playbooks end at it. A route that lands work without opening a change is no longer silently possible:
its last step names the handoff.

The local `opening-a-pr` route carries a body shape upstream writes; when the upstream is installed, step 1
reads that body verbatim and this shape is not consulted. Both layers are consistent with the ladder, not
duplicated.

## Verification

`sh scripts/gate.sh` passes: `capabilities.mjs --check` reports 22, `verify-install.mjs skills --all`
reports 21, and the notes checkers report 12 notes.

`grep -rn orchestrate .` outside `refs/` and `.agents/notes/` returns nothing.
`node scripts/playbooks.mjs --list` reports 24 routes and no `orchestrate`.
`grep -l 'with \`opening-a-pr\`' skills/zw/playbooks/*.md` lists the eight wired routes.
