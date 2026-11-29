# Agent Note: AGENTS.md is the router and the guards, and the rules live in coding-standards

Status: implemented

## Problem

`AGENTS.md` was the repo's whole authoring manual at 104 lines and 1596 words, loaded on every
turn whether or not the task touched a skill. It mixed four grades of material: the repo's identity,
a layout block that repeated `DESIGN.md` section 3 line for line, eight authoring rules that mixed
what a checker already enforces with judgment no checker can hold, and reference such as the
install contract's eighteen lines of resource-resolution rules.

Two files already owned half of it. `docs/agents/build-and-test.md` carried the gate steps and the
rule-to-enforcer table, so the Gates bullets described checkers a second time. `DESIGN.md` carried
the layout, the vendoring decisions and the install contract, so AGENTS.md repeated them. A sentence
that restates another file does not just cost tokens: it is a second edit point, and the two copies
diverge on the first change that edits one.

The cost was not only length. A rule list sized for the always-loaded file is read at the moment an
agent picks up a skill, which is the moment it is least able to tell the mechanical rules from the
judgment ones. The three grades want three different treatment: a script enforces one, the reviewer
applies one, and the author consults the other only while editing that surface.

## Decision

`AGENTS.md` is 25 lines: a purpose line, a six-row pointer table whose rows are the branches of
work in this repo, the gate command, and four guards. `docs/coding-standards.md` is 93 lines and
holds the instructions: skill authoring rules 1-8 with the judgment paragraph, `## Scripts`,
`## Vendoring`, `## Upstream records`, and `## Install contract`, each heading holding its rules
and then the reference behind them under a sub-heading.

The four guards stay always-loaded because a pointer is the wrong home for them: the frozen list
in `DESIGN.md` section 4, never editing a file under `vendor/`, no skill body depending on a file
outside `skills/`, and English with no em dashes. Each is one line, and each is the kind of thing
an agent should hit before it starts rather than after it fails.

The move happened as three commits, each a complete pass with its own gate run, each more
aggressive than the one before:

1. No-op pruning, 104 to 82 lines. Deleted sentences that restated the harness's own behaviour,
   rationale `DESIGN.md` already carries, and the layout block and gates bullets that duplicated
   the two files above. One deletion was wrong and was corrected in the same pass: the gate
   command and its pointer are the access path, not a copy.
2. Progressive disclosure, 82 to 55 lines. Moved the reference only an author of that surface
   needs into `docs/coding-standards.md`, and kept one instruction line per rule with a pointer
   that names the branch which reaches it. Absorbed the three facts of the gates bullets that
   `docs/agents/build-and-test.md` did not already carry, then deleted the bullets.
3. Instruction relocation, 55 to 25 lines. Moved the rules themselves into
   `docs/coding-standards.md` and rebuilt `AGENTS.md` as the pointer table and the guards.
   `README.md`, `DESIGN.md` and `scripts/verify-authoring.mjs` now point at the new file, and the
   checker's failure text says `coding-standards rule N`.

## Alternatives considered

### Why not rewrite AGENTS.md in one pass?

One diff that changes the shape, the rules and the reference gives a reviewer no way to see which
deletion was safe and which one silently dropped a rule. The three passes are separately checkable:
the first can be judged by whether every heading survived, the second by whether every moved block
landed under a heading that covers it, the third by whether each rule still reads as a rule.

### Why not keep the rules in AGENTS.md and only prune?

That is the first pass, and it leaves the second problem in place. Pruning removes dead sentences;
it does not fix the order. The rules sat above the reference in one file, so an agent reading rule
2 met the YAML subset before it met the task that needed it.

### Why not three branches, or three PRs, one per scheme?

Three variants of one decision file rot: the moment one lands the other two describe a tree that no
longer exists, and nobody merges the one they liked. The escalation was kept as commits on one
branch so the final state is the scheme, and the intermediate states stay reviewable in history.

### Why not `CODING_STANDARDS.md` at the repo root?

The owner's home convention is `docs/coding-standards.md`, named in `AGENTS.md` in the parent
checkout, and `DESIGN.md` section 3 lists every repo path. `docs/` is where this repo keeps prose
that is not shipped: a root file would be one more path for the layout to track and one more file
the installer might have to argue with.

## Consequences

The authoring rules now sit behind a pointer in a file the harness does not auto-load, so the
pointer's wording carries the reach. Every pointer row names a branch of work and the section to
read for it; a row that names only a file is the failure mode to avoid. The guards stay in
`AGENTS.md` for the same reason.

`docs/coding-standards.md` is now the single place a rule changes. `DESIGN.md` keeps the contract,
the layout, the artifact paths and the decisions, and points at the rules file for mechanics;
`docs/agents/build-and-test.md` keeps the rule-to-enforcer table.

One stale class remains deliberately: `docs/adr/*` and `.agents/notes/*` written before this
change still say "the eight authoring rules in `AGENTS.md`". They record what was true when they
were written, and a history edited to stay current stops being history.

## Verification

`wc -l -w` at each pass: 104/1596, then 82/1327, then 55/978, then 25/322, with
`docs/coding-standards.md` at 93/1403.

The three zero-greps that proved no pointer was left behind, run at the repo root with `refs/`,
`.audit/`, `.agents/notes/` and `docs/adr/` excluded: `authoring rules in .AGENTS`,
`the detail behind rule`, and `frozen list in .AGENTS`.

`sh scripts/gate.sh` exits 0 after each pass, including the vendored notes checkers.
`node scripts/verify-authoring.mjs --test` exits 0 after the message change, whose fixtures match
on prose that the change does not touch.

Every heading named by an `AGENTS.md` row was listed from its target file and matched. The rules were
read against the 55-line file they came from: the eight authoring rules, the judgment paragraph, the
script rules, the three vendoring rules, the driving-skill paragraph, the drift instruction and the
install contract all keep their demands. The differences are pointer wording inside rule 2 and
vendoring rule 2, and the gate and install lines, which merged two sentences each.
