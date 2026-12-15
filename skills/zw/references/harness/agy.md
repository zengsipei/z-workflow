# agy adapter

agy is a native Antigravity session, and it delegates with its own `invoke_subagent`, `define_subagent`
and `swarm` tools. A session that exposes those tools is the native harness, and this file governs
it. AGY started through `codex-tunnel` has delegation disabled by the tunnel host and a workspace on
the far side of SSH: that is the separate `agyt` profile, governed by [agyt.md](agyt.md). The
portable part of delegation is in [index.md](index.md); what follows is only what AGY changes.

## Call

```text
invoke_subagent
  TypeName: <self for a general child, research for a read-only one, or an agent type this session loads>
  Role: <three to five words>
  Prompt: <the complete brief>
  Model: <one of inherit, flash_lite, flash, pro>
  Workspace: <inherit, branch, or share>
```

`invoke_subagent` always runs in the background and notifies when the child ends, so never poll for
it. More work goes to a settled child with `send_message`; `manage_subagents` lists or stops children.
`define_subagent` creates a transient agent type when the same brief runs more than once. `swarm`
runs a user-invoked parallel pool, so call it only when the user invoked `/swarm` or a swarm is
already active.

## The four model tiers

`Model` accepts only `inherit`, `flash_lite`, `flash`, and `pro`. It takes no provider, no vendor
slug, and no effort field. A line in the key table is `<provider> <model> [effort]`, so every route
in the `## agy` section writes the fixed word `tier` in the provider slot and one of the four tiers
in the model slot:

```markdown
## agy

how-explorer: tier flash_lite
review-standards: tier pro, tier flash
comment-sicko: inherit
feature: inherit
```

`--check` refuses any other provider word, a tier outside the four, and a third token: an `agy` line
takes no effort, and the global `budget:` never applies to it. Resolve a key with
`node <zw-skill>/scripts/role-route.mjs <key> --harness agy`, and pass the `model` it returns as
`Model` only when it reports `inherit: false`. On `inherit: true` send neither field, and the child runs on the session's
model. The `provider` it prints is the fixed word `tier`, which the tool has no field for: drop it.
`feature: inherit` and `feature: tier inherit` both leave the child on the session model.

The resolver's `--efforts` and `--shift` need an effort ladder; AGY declares none, so a shift never
applies. A faster lane is a different tier or a different key.

`invoke_subagent` picks tiers rather than model ids, so it cannot confirm that two children run on
different model families. A lower tier than the writer's is not proof of a different family: say
which tier ran and that the family is unconfirmed. `agy models` lists the account's exact model slugs
for the command line, and none of them is a valid `Model` value.

## Main thread and children

The main thread owns the plan, the review verdict, and verification; a child produces one leg and
never the decision. Fan out only when at least three subtasks touch disjoint files and their
interfaces are already settled, or when the leg only means something from a context that did not
write the code, such as an independent review or an independent scan of sources. Everything else runs
on the main thread: one ticket of code, one migration, or a contested design call goes to a single
owner that fans out internally after its blocking phase.

For a key in the brief, hand the vendored definition's absolute path to the child, with the path to
`zw/SKILL.md` beside it, as `index.md` describes. The workflow installs no agent definition, and the
vendored `poteto-agent.md` carries a Cursor model slug that is not one of the four tiers: spawn
`TypeName: "self"` and pass the paths in `Prompt`, or reuse a type of that name when the session
already loads it. A leg that only reads uses `TypeName: "research"`, which has no network access;
when the leg needs network or MCP tools without editing files, use `self` and say in the brief not to
edit.

## First use

When the resolver answers `no agy section`, follow the [shared first-use steps](roles.md#first-use)
with `--harness agy` before the first delegation. The source is the `invoke_subagent` schema this
session mounts, which lists exactly four tiers and no effort: `inherit`, `flash_lite`, `flash`, and
`pro`. Prefer `flash_lite` or `flash` for exploration and `pro` for review or synthesis. Propose no
tier the live schema does not list, and write no section when the tool is not exposed. The shared
steps' rule about an explicit effort or `default` does not apply here, because an `agy` line has no
effort slot.

## Delegation unavailable

When the session exposes no `invoke_subagent` or the host denies it, best-effort legs run sequentially
on the main thread and the reply reports the fallback. That covers the legs whose output this context
can produce at all. A leg whose result only means something from a context that did not write the
code, such as `review-standards`, `review-spec`, or `independent-verifier`, has no sequential
substitute: run on the main thread, it reports what the writer already believed. Either a fresh
context runs it, or the reply reports the leg as INCONCLUSIVE and the change stays unverified. A
same-context pass is never reported as independent. A route the user required is not replaced
silently: report the limitation and ask before substituting.

## Continuing and stopping

A child notifies when it ends, so never poll `manage_subagents` in a loop and never write its result
before the notification arrives. Send more work to a settled child with `send_message`, addressed by
the id the spawn returned, and stop a running child with `manage_subagents`.

## Questions

Questions to the user go through `ask_question` when the session mounts it. A headless `agy -p` run
has no question tool, so ask inline as a numbered list with the recommended option first, one round
ordered by blast radius: the question whose answer overturns the branch goes first.

## Isolation

`Workspace: "branch"` gives a child an isolated clone and `Workspace: "share"` an isolated working
copy that shares repository storage; `Workspace: "inherit"`, the default, shares the parent's tree.
Use an isolated form when workers must not share a tree, and name the branch or commit the worker
checks out.

## Wake

A child notifies on its own, so end the turn and let the notification wake the session. When the
session mounts the scheduler, `schedule` offers a one-shot `DurationSeconds` timer or a
`CronExpression`; name the construct the session actually mounts, and state the gap in the reply when
it mounts none. A sleep loop is never the mechanism.
