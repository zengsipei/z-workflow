# DSH adapter

DSH delegates with its own `subagent` tool, which takes an optional provider, model and reasoning
effort per child. Those fields carry the route, whichever step of the resolution order in `index.md`
supplied it: a field the brief names, or the key's line when the user configured one. No plugin is
involved: anything installed
beside the workflow can be gone before the next session, so nothing here depends on it.

## Call

```text
subagent
  description: <three to five words>
  prompt: <the complete brief>
  provider: <from the key table>
  model: <from the key table>
  reasoning_effort: <from the list that model declares>
```

Resolve the last three with `scripts/role-route.mjs <role> --harness dsh`, and pass them only when
it returns `inherit: false`. On `inherit: true` send `description` and `prompt` alone and let the
child inherit this conversation. A route this session does not authorize is that same case: drop to
inheritance, say so in one line, and carry on.

`subagent_fork` also delegates, seeded with this conversation and inheriting this route. It takes no
route fields, which makes it the cheapest child for a review or a continuation that already has the
context in play.

## Authorized routes

`list_subagent_models` is the harness's own answer to which routes exist, and it ends with the
routes this session authorizes when the deployment enforces routing. Never send a route the session
does not authorize, and never invent a model id: a rejected route costs a call and teaches nothing.

## First use

When the resolver answers `no dsh section`, follow the [shared first-use steps](roles.md#first-use)
with `--harness dsh` before the first delegation. The source is `list_subagent_models`: with no
argument it lists providers, with a provider its models, and with a model the reasoning efforts
that model declares. Propose only routes its closing list says this session authorizes. A model
that declares no effort gets `default`, because an effort filled in for it is rejected at the call.

## Keys

`scripts/role-route.mjs <key> --harness dsh` prints the provider, model and effort for a key, plus
the whole panel when the line holds more than one route. Pass `--route-index` to choose from a panel.

| Key kind | Example | Why it has its own line |
|---|---|---|
| Playbook | `feature`, `bug-fix`, `hillclimb`-style work under `investigation` | one run, one route at the top |
| Sub-workload | `how-explorer` cheap, `how-explainer` strong | a fan-out leg and its synthesizer are different jobs |
| Agent type | `poteto-agent`, `comment-sicko`, `independent-verifier` | `independent-verifier` must not share the writer's route |

A brief names the key, and the key's line decides the route. When the brief also names a model or
effort, that field wins over the line.

For a leg harder or easier than its key, pass the ladder `list_subagent_models` printed and let the
resolver move along it:

```text
node scripts/role-route.mjs review-standards --harness dsh --efforts low,high --shift 1
```

It prints the route with the shifted effort and an `effortShift` block saying what it applied and
whether it clamped. A shift never invents an id, so the ladder is required.

## Continuing and stopping

A child returns a subagent id and notifies on its own when it ends, so never poll `list_agents`.
More work goes to a settled child with `send_message`, and the current turn stops with
`interrupt_agent`.

## Long commands

A foreground tool call dies at the harness deadline of 120 s with nothing kept, and a test suite, a
typecheck or a build routinely outlasts that. Anything measured in minutes goes to a background job
and comes back through its wait; a foreground call with a large timeout does not help, because the
harness deadline overrides it.

A CPU-bound gate owns the machine. Running the full suite beside a dev server, a browser drive or a
second build does not overlap the work, it slows both: a serial suite measured at 255 s took 413 s
with a browser probe running beside it. Start the gate, then read or review, and leave anything that
compiles or renders for after it settles.

## Wake

An autonomous route needs a construct that brings the run back. DSH has no `/loop` built in, so name
one of these instead of assuming it, and only when this session mounts it:

| Situation | Construct |
|---|---|
| One watched event: CI, a merge, a ref advancing | Start the watcher as a background job and block once on `job_output` with `wait: true`; a timeout returns too, so re-arm instead of reading it as the event |
| The next input, or a child's finish | End the turn and let the notification wake the session; `wait_agent` blocks only when the next turn is the immediate need |
| Same-conversation iteration to a predicate, on a user-requested unattended run | Goal rounds, which continue this agent with its context |
| Fresh-agent iteration, on an explicit Ralph request | `ralph({ objective, maxRounds })`, which returns on a worker report of `complete` or `blocked`, or at the round cap |
| A time-based heartbeat with no event to watch | None. State the gap in the reply and let the user restart the run |

A `complete` report is a claim, not a proof, so verify the predicate in the workspace before accepting
it. Each round sees the objective and the previous handoff only, so the objective carries the exit
predicate and the workspace carries the trail.

## Isolation

DSH has no isolation field: children share the parent's working directory. When workers must not
share a tree, the parent creates the worktree or a unique directory and puts that path in each
brief.
