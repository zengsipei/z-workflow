# Capabilities

A route step names a capability, never a publisher. This file records the ladder a capability
resolves through and, in the second table, what a name inside an upstream body means here.

## The ladder

1. **Local.** A file this skill set ships. Always first, so a machine with z-workflow alone runs
   every route the spine needs, and so a step written today behaves the same tomorrow.
2. **Installed.** An upstream file read where it sits, verbatim. Nothing is copied, so nothing can
   fork or age: the upstream keeps its own edits and the route picks them up.
3. **Missing.** The step is written `skip: <reason>` in the todo list, and the reply names it as a
   blocker. No route pretends a step ran.

Only a byte-identical asset is vendored, a checker, a CLI or an agent definition. Prose is never
copied, because a copy forks silently and ages where a read order does not.

`scripts/capabilities.mjs` resolves this file. `--list` prints where each capability resolves in the
current environment, `--check` proves every `Local` path exists here and every row declares its
missing step, and `--test` runs its own fixtures.

In a route step, Installed means read the resolved file where it sits and follow it as written; a
route adds only a route-specific caveat, if any, and what Missing does.

## Capabilities

| Capability | Local | Installed | When missing |
|---|---|---|---|
| `code-review` | `zw-code-review/SKILL.md` | `code-review/SKILL.md` | The route runs one review pass on the main thread and says it was not two-axis. |
| `decision-note` | `zw-write-notes-like-deepseek/SKILL.md` | - | The change ships without a note, and the reply says a non-trivial change has no record. |
| `how-explainer` | `zw-how/SKILL.md` | `how/SKILL.md` | Design proceeds from a reading of the code instead of an explanation, and no scoped note is written. |
| `pr-babysit` | - | `pstack/skills/poteto-mode/playbooks/babysit.md`, `poteto-mode/playbooks/babysit.md` | The route stops. A status pass without that procedure is one forge read, not a watch loop. |
| `autopilot-full` | - | `pstack/skills/poteto-mode/playbooks/autopilot-full.md`, `poteto-mode/playbooks/autopilot-full.md` | The route stops. A queue run without that procedure is a series of one-shot PRs. |
| `autonomous-run` | - | `pstack/skills/poteto-mode/playbooks/autonomous-run.md`, `poteto-mode/playbooks/autonomous-run.md` | The run becomes one bounded batch, and the reply names the loop procedure it could not read. |
| `multi-phase-plan` | - | `pstack/skills/poteto-mode/playbooks/multi-phase-plan.md`, `poteto-mode/playbooks/multi-phase-plan.md` | The plan is written from the route's own shape, and the reply says the upstream checker did not run. |
| `pause-safely` | `zw-handoff/SKILL.md` | `pstack/skills/poteto-mode/playbooks/pause-safely.md`, `poteto-mode/playbooks/pause-safely.md` | The resume note is written from the route's own checklist, and the reply says the upstream shape did not run. |
| `session-pickup` | `zw-handoff/SKILL.md` | `pstack/skills/poteto-mode/playbooks/session-pickup.md`, `poteto-mode/playbooks/session-pickup.md` | The trail is read by this route's own steps, and the reply says the upstream pickup shape did not run. |
| `run-log` | `zw/references/experiment-log.md` | `show-me-your-work/SKILL.md` | The run keeps no trail, and the reply says the record is missing. |
| `verification-skill` | `zw-create-verification-skill/SKILL.md` | `create-verification-skill/SKILL.md` | The route falls back to the repo's own script, and one run proves the behaviour by hand. |
| `authoring-a-skill` | - | `pstack/skills/poteto-mode/playbooks/authoring-a-skill.md`, `poteto-mode/playbooks/authoring-a-skill.md` | The route applies the four rules it restates and says the upstream validator did not run. |
| `eval` | - | `pstack/skills/poteto-mode/playbooks/eval.md`, `poteto-mode/playbooks/eval.md` | The comparison runs without the upstream procedure, and the reply says the blinding rules came from this route's own list. |
| `hillclimb` | - | `pstack/skills/poteto-mode/playbooks/hillclimb.md`, `poteto-mode/playbooks/hillclimb.md` | The loop runs on this route's own steps, with the run log as the decision record. |
| `opening-a-pr` | - | `pstack/skills/poteto-mode/playbooks/opening-a-pr.md`, `poteto-mode/playbooks/opening-a-pr.md` | The change is opened from this route's own steps, and the reply says the upstream body did not run. |
| `perf-issue` | - | `pstack/skills/poteto-mode/playbooks/perf-issue.md`, `poteto-mode/playbooks/perf-issue.md` | The measurement story is carried by this route's own steps, and the reply says the upstream shape did not run. |
| `prototype` | - | `pstack/skills/poteto-mode/playbooks/prototype.md`, `poteto-mode/playbooks/prototype.md` | The throwaway is built from this route's own steps, and the reply says the upstream shape did not run. |
| `runtime-forensics` | - | `pstack/skills/poteto-mode/playbooks/runtime-forensics.md`, `poteto-mode/playbooks/runtime-forensics.md` | The live signal is captured from this route's own steps, and the reply says the upstream shape did not run. |
| `trace-forensics` | - | `pstack/skills/poteto-mode/playbooks/trace-forensics.md`, `poteto-mode/playbooks/trace-forensics.md` | The artifact is read from this route's own steps, and the reply says the upstream shape did not run. |
| `visual-parity` | - | `pstack/skills/poteto-mode/playbooks/visual-parity.md`, `poteto-mode/playbooks/visual-parity.md` | Parity is claimed only from this route's own baseline and image diff, and the reply says the upstream body did not run. |
| `worktree-cleanup` | - | `pstack/skills/poteto-mode/playbooks/worktree-cleanup.md`, `poteto-mode/playbooks/worktree-cleanup.md` | The audit runs from this route's own steps, and the reply says the upstream script did not run. |
| `why-investigator` | `zw-why/SKILL.md` | `why/SKILL.md` | The reply gives the cause from the record it already read, and marks it as unproven. |

## Names an upstream body uses

An upstream body is read verbatim, so it keeps its own vocabulary. This table is the adapter: a name
listed here is resolved to the local row before the step runs, and a name absent from both tables is
`skip: <reason>` in the todo list.

| Name | Here |
|---|---|
| `/loop` | The harness adapter's Wake construct: one blocking wait on a background job for a watched event, goal or `ralph` rounds for iteration, and a stated gap when nothing can be watched. |
| `show-me-your-work` | The run log in this skill's `references/experiment-log.md`, written with the vendored `vendor/pstack/show-me-your-work/scripts/log.sh`. |
| `ketchup` | The `Reply:` line of the route being run. |
| `deslop` | `zw-unslop` |
| `no-comments` | `zw-no-comments` |
| `swarm` | The fan-out rule in `zw-implement`, with each leg on its own route key. |
| `figure-it-out` | `zw-wayfinder` for the map, and this skill for the route. |
| `control-ui`, `control-cli` | The repo's own `verify-<app>` skill from `zw-create-verification-skill`. |
| `architect`, `interrogate`, `reflect`, `arena` | No equivalent, so the step is skipped with the reason that no local route covers it. |
| `benchmark-checklist`, `build-the-lever`, `exhaust-the-design-space`, `laziness-protocol`, `encode-lessons-in-structure`, `guard-the-context-window`, `prove-it-works`, `sequence-verifiable-units`, `separate-before-serializing-shared-state`, `never-block-on-the-human`, `principle-*` | The standing rules in this skill's `SKILL.md`. |
| `create-skill` | The target repo's own skill-writing standard where it has one, otherwise the four authoring rules the route restates. |
| `gh`, `origin pr` | The forge the target repo records in `docs/agents/issue-tracker.md`. A repo with no recorded forge skips the forge step. |
| pstack's own poteto-mode/scripts/watch-pr/watch-pr | No local copy. The route makes one status call when the user asks for one instead of polling. |
| pstack's own poteto-mode/references/bugbot-triage.md | No local copy. A dismissal needs a concrete disproof quoted in the reply. |

## Provenance

- Upstream: none
