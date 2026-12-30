# Playbooks

A playbook is a markdown file holding a route through the spine. It is a procedure written in prose:
z-workflow ships the routes in the table below, and a repo and a user can each layer their own over
them. Nothing validates the file and nothing refuses to run it, so the wording carries the weight. A
Mandatory line is not negotiable, and a step that cannot be taken is named in the reply rather than
dropped quietly.

## The shipped routes

Each file is one route. A route whose step needs a publisher names a capability instead, resolved
against `references/capabilities.md`, so the same route runs on a machine that has the upstream and on
one that does not.

| Route | File | Fits when | Capability it needs |
|---|---|---|---|
| Feature | `playbooks/feature.md` | new behaviour, landing as reviewed code | none |
| Bug fix | `playbooks/bug-fix.md` | something broken, cause unknown | none |
| Investigation | `playbooks/investigation.md` | an answer, not a change | none |
| Refactor | `playbooks/refactor.md` | same behaviour, new shape | none |
| Ship | `playbooks/ship.md` | the work exists, only landing remains | none |
| Autopilot | `playbooks/autopilot.md` | a queue of independent changes runs with no human turn between items | `autopilot-full` |
| Babysit | `playbooks/babysit.md` | one change or a stack is driven to merge-ready | `pr-babysit` |
| Autonomous run | `playbooks/autonomous-run.md` | one task is driven to a stated end with no stop for the user | `autonomous-run` |
| Autopilot stack | `playbooks/autopilot-stack.md` | a queue is built and verified, and the operator lands it | `autopilot-full` |
| Multi-phase plan | `playbooks/multi-phase-plan.md` | the deliverable is the plan another session executes | `multi-phase-plan` |
| Pause safely | `playbooks/pause-safely.md` | the user asks for a stop, explicitly | `pause-safely` |
| Session pickup | `playbooks/session-pickup.md` | a session resumes work an earlier one left unfinished | `session-pickup` |
| Perf issue | `playbooks/perf-issue.md` | one number is wrong and the fix must be tied to a measurement | `perf-issue` |
| Hillclimb | `playbooks/hillclimb.md` | sustained improvement of one measurable thing against a target | `hillclimb` |
| Eval | `playbooks/eval.md` | two variants have to be compared rather than guessed at | `eval` |
| Runtime forensics | `playbooks/runtime-forensics.md` | a live process holds the answer | `runtime-forensics` |
| Trace forensics | `playbooks/trace-forensics.md` | the capture already exists and the artifact holds the answer | `trace-forensics` |
| Prototype | `playbooks/prototype.md` | a design or behavioural decision is cheaper to settle by building a throwaway | `prototype` |
| Visual parity | `playbooks/visual-parity.md` | a reimplementation has to match an existing surface exactly | `visual-parity` |
| Opening a change | `playbooks/opening-a-pr.md` | work is ready to be opened for review | `opening-a-pr` |
| Worktree cleanup | `playbooks/worktree-cleanup.md` | disk is short and dormant trees are why | `worktree-cleanup` |
| Authoring a skill | `playbooks/authoring-a-skill.md` | a skill is written or changed | `authoring-a-skill` |
| Refactoring | `playbooks/refactoring.md` | the upstream name for Refactor; points at it | none |
| Shipping | `playbooks/shipping.md` | the upstream name for Ship; points at it | none |

Twenty-four files cover the twenty-two shapes cursor pstack ships. Two of them, `refactoring.md` and
`shipping.md`, are pointers to the routes this set renamed, so a source that uses the upstream word
still resolves. Each upstream shape arrives the same way: a short route that names the capability,
resolves it, and skips it with a reason when the machine does not have it. No upstream prose is copied,
so no route can drift from the text it drives.

## Matching a request to a route

A request that names a shape has already picked the route, so this table is read before anything is
asked. A phrase that matches nothing falls back to the five task shapes.

| The request sounds like | Route |
|---|---|
| run until it works, keep going until the tests pass, drive it to done | `autonomous-run` |
| autopilot this queue, full autopilot, one owner per change | `autopilot` |
| autopilot but do not merge, stack them and I will land it | `autopilot-stack` |
| babysit this, get it green, address the review comments, check on the change | `babysit` |
| run this whole programme, own this migration until it lands | `autonomous-run`, or `autopilot` for a queue |
| plan this out for someone else to execute | `multi-phase-plan` |
| pause here, stop for now | `pause-safely` |
| pick up where the last session stopped | `session-pickup` |
| why is this slow | `perf-issue` |
| make this faster over time, push the number down | `hillclimb` |
| compare these two variants | `eval` |
| it is spinning or leaking right now | `runtime-forensics` |
| here is the profile, the trace, the heap snapshot | `trace-forensics` |
| mock it up, sketch it to decide | `prototype` |
| match the old design pixel for pixel | `visual-parity` |
| open it for review | `opening-a-pr` |
| clean up the worktrees, the disk is full | `worktree-cleanup` |
| write or change a skill | `authoring-a-skill` |

## Where a route is looked up

By file name, nearest layer first:

1. `<repo>/.agents/zw-playbooks/<name>.md`, this repo's route
2. `~/.agents/zw-playbooks/<name>.md`, your route in every repo
3. the ones in this skill's `playbooks/` directory, what z-workflow recommends

A file with a new name adds a route. A file named after a shipped route replaces it whole. There is no
merge and no schema: a `zw-` skill named in a step is a handoff, and a step that names none runs
without a skill handoff, under the route's delegation rule: hands-on work goes to a fresh subagent,
and the main thread keeps plan, review, verification. A model-invoked skill is loaded; a human-invoked
one is read, by opening its `SKILL.md` at its sibling path (`../zw-how/SKILL.md`) and following it,
which is what pstack's own playbooks do where a skill cannot be called.

## Reading them

```text
node scripts/playbooks.mjs --list --repo <repo>
node scripts/playbooks.mjs <name> --repo <repo>
```

`--list` prints every route in effect with the layer it came from and the layers it covers, and
`<name>` prints the file that wins, content and all. Both take `--repo` and `--user`.

`<repo>` is any directory inside the target repo. The script walks up from it to the nearest `.git`
and reads the project layer there, so a subdirectory finds the same routes as the root. Without
`--repo` it starts from the working directory, which is the wrong repo whenever the session started
somewhere else, a directory of several checkouts for example. The root in use prints on stderr.

## Writing one

Any markdown will do. The shape that reads well is a heading, one line on when the route fits, and a
numbered list of steps:

```markdown
# Spike

Recommended when a design question needs a throwaway answer.

1. `zw-wayfinder` the decisions the spike has to settle
2. `zw-implement` prototype only
3. Drive the prototype through the repo's verification route and keep the evidence
```

Naming a `zw-` skill in a step hands off to that skill. Naming none, as the reproduction step of Bug
fix and the last step of this example do, means the step runs without a skill handoff, under the
route's delegation rule: hands-on work goes to a fresh subagent, and the main thread keeps plan,
review, verification. Name `zw-create-verification-skill` only where a route has to be built: the
step that gathers evidence drives the `verify-<app>` skill it generated. That is the whole
convention, and departing from it costs nothing but a step that reads oddly.

Every shipped route ends with a `Reply:` line listing what the closing message to the user must
contain, evidence included, so the report has the same shape every time instead of being asked for. It
is part of the route rather than a file format: nothing reads it, and following it is what makes the
route complete.

## Provenance

- Upstream: none
