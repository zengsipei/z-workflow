# Agent Note: Autonomous run names a wake construct instead of the upstream loop body

Status: implemented

## Problem

The capability table gives `autonomous-run` no Local file, only two Installed guesses at pstack's layout, so the
route degraded to one bounded batch on a machine with no pstack under the resolver's search roots. The
prose itself was not absent from the disk: a reference clone of cursor's plugins sat under `refs/`, and
`refs/` is gitignored as a local research cache that no fresh checkout has.

The route also said a time-based wait "has no equivalent here" without saying what does exist. DSH mounts
goal rounds, the Ralph tool and background jobs with a blocking wait, so a reader was told the gap existed
while three constructs sat beside it.

## Decision

Step 3 of `playbooks/autonomous-run.md` names the construct the harness supplies rather than the upstream
`/loop` it cannot supply, and points at `references/harness/index.md`. The concrete mapping lives in
`references/harness/dsh.md` under a Wake heading, because harness tool names in a playbook break the
harness-neutral rule the whole skills tree keeps:

- one watched event: a background job, then one `job_output` wait, re-armed on timeout;
- the next input or a child's finish: the turn ends and the notification wakes the session;
- same-conversation iteration on a user-requested unattended run: goal rounds;
- fresh-agent iteration on an explicit Ralph request: `ralph`, whose `complete` is a claim to verify;
- a time-based heartbeat: still no construct, and the reply says so and the user restarts.

`references/capabilities.md` drops "No equivalent" for `/loop` and names that Wake construct, so the two
files no longer contradict each other.

## Alternatives considered

Add `refs/plugins` to `DEFAULT_SEARCH` in `capabilities.mjs`. Then every shape resolves on this machine with
no install step, which reads as the more cohesive answer.
It makes an untracked research cache a runtime dependency: a fresh clone has no `refs/`, so the same row
resolves differently on two machines for a reason no user can see. It also freezes one pinned upstream
commit, which is the silent fork that D2 and ADR 0010 removed, and it empties the Installed rung of its
meaning, which is what this machine actually has. `--search` already covers a deliberate one-off read.

Put the DSH tool names in the playbook, next to the step that needs them. A reader then has the construct
without following a second file.
A playbook is read on every harness, and naming `job_output` or `ralph` there is exactly the host coupling
that `harness/index.md` exists to confine. The adapter is the one place a harness's own vocabulary is legal.

Leave step 3 as it was, because the route already degrades with a stated gap. That was true and still is for
a machine with nothing installed. It stopped being complete once the adapter could name three constructs,
and a step that says "no equivalent" beside a construct that exists teaches a reader to skip the ladder.

## Consequences

A machine with no pstack still reports `autonomous-run` as missing, and that is now only about the upstream
prose. The wake mechanism no longer depends on that prose, so the route keeps its shape either way.

The adapter now owns a second non-neutral construct beside delegation, and `harness/index.md` says so.

The Ralph row is bounded by its own contract: fresh agents, bounded handoff, and a report that is not
independently verified. The goal row remains the closer shape to the upstream body, because it continues
one agent with its context.

## Verification

`sh scripts/gate.sh` passes on this tree, including `verify-install.mjs skills --all`,
`verify-authoring.mjs skills`, `capabilities.mjs --check` and the notes checkers.

`node skills/zw/scripts/capabilities.mjs --list` still prints `autonomous-run` with `layer: missing` and
`path: null` on this machine, which is the correct answer for an absent upstream. With
`--search refs/plugins` the same row prints `layer: installed` and the pstack path, which proves the row
and the file are sound and only the search root differed.
