# Agent Note: Give the agyt remote profile its own adapter and move independent legs to a fresh session

Status: implemented

## Problem

z-workflow's adapter layer is organized as one file per harness (D10), but AGY has two running forms: native AGY on the local machine has `invoke_subagent` / `define_subagent` / `swarm`; a remote AGY launched through `codex-tunnel` (hereafter agyt) has subagents and desktop interaction disabled by the tunnel host, and its workspace is on the other side of SSH. Writing both into one file would record "no delegation + remote headless" as a fact about AGY's form, and the native form's parallel capability would be caught by the same rule.

The Degradation section of `references/harness/index.md` had only one rule: without subagents, "run sequentially on the main thread and report the degradation". For a leg such as `zw-code-review` that needs "a context which did not write this code", sequential execution is the same as cancelling it: a self-review in the same context reports what the author already believes. One actual run produced 12 nominal mounts across 12 tickets, 0 actual executions, and not one place marked it unverified. The last paragraph of DESIGN section 7 says the same thing, and tightening only one place would immediately fork the contract from the skills.

`playbooks/bug-fix.md` step 1 is the Mandatory "reproduce on the real surface", but an agyt session has no desktop window, so the rule becomes a dead end there.

The archive path has another deterministic failure: the vendored `archive-agent-note.ts` matches exactly with `l === "Status: implemented"`, while the format checker first normalizes line endings before reading (`verify-agent-note-format.ts`), so a CRLF note passes the gate and always fails to archive. The vendor rule is "a file is never edited", so the fix does not land in that file.

## Decision

Five connected changes land together:

1. `skills/zw/references/harness/agyt.md` is added, with one row in the Adapters table of `index.md` marked `none: the tunnel disables delegation`. The top of the file states that it is a profile rather than a harness: native AGY keeps its own subagent tools and is not bound by that file. `roles.md` gets no agyt section, because that form never spawns a child, so `role-route.mjs` has no route to resolve.
2. The Degradation section of `index.md` splits into two rules: sequential execution covers only legs this context can produce; an independence leg has no sequential substitute, so it either runs in a new context or the reply reports `INCONCLUSIVE` and the change stays unverified. DESIGN section 7 is changed to the same wording, and DESIGN section 7 also records that the agyt row is only a profile.
3. `playbooks/bug-fix.md` step 1 gets a remote headless branch: the deepest headless entry point that reaches the same failure path is the real surface, and after the fix comes exactly one real-device confirmation, naming the reproduction surface and the confirmation surface separately. The Mandatory "reproduce first" rule is not relaxed; only "which surface counts as the real surface" is relaxed.
4. `zw-write-notes-like-deepseek` adds `scripts/normalize-note-eol.mjs` (zero-dependency, idempotent, with `--test` covering CRLF rewrite, LF left unchanged, and a second run changing nothing), and normalization runs before archiving. The three check commands in Harness change to `npx --yes tsx`, eliminating this round's retry from the install prompt in a terminal-less shell.
5. This note records the trade-offs.

## Alternatives considered

- **A single `agy.md` for both forms**: the strongest argument is one file per harness and the fewest files. It loses because the tunnel form's "no delegation" comes from host configuration, not an AGY capability limit; written into a shared file, the local form's parallelism would be covered by the same degradation text.
- **Edit the vendored `archive-agent-note.ts` directly and update its sha256 in `VENDOR.md`**: the strongest argument is one fix with no extra script. It loses because vendor rule 1 requires byte-identical files, and the whole point of rule 3 is that "an edited copy cannot pass as the original"; hand-editing the manifest makes that rule certify itself, and a later re-sync from upstream would silently drop the local change.
- **Only require LF line endings in the writing standard**: the strongest argument is that no code is added. It loses because the gate itself accepts CRLF, so a person following the standard would still hit the failure; the fault is the archive script's exact match, not the author.
- **Degrade review to a sequential main-thread self-review and mark it**: the strongest argument is zero cost. It loses because the output shares the author's belief set: it is called a review but carries no independent information, and a mark cannot recover the quality of the judgement.
- **Write a new ADR**: the strongest argument is that "a fourth adapter + the profile concept" counts as an architecture decision. It loses because D10 is already "one adapter per harness"; this change only distinguishes a profile inside it, so changing DESIGN section 7 is enough, and another ADR would be a second copy of the same decision.

## Consequences

- Gain: the remote form has a degradation path with a name to look up for the first time; a review leg's failure changes from disappearing silently to one `INCONCLUSIVE` line in the reply; the archive failure for CRLF notes is gone; the npx prompt in a terminal-less environment is gone.
- Cost: independent review depends on a person manually opening a second session; if they forget, only one line of notice remains and the gate will not open one for them; the boundary between agyt and native AGY is maintained by the words at the top of the file, and no checker can tell whether the current session is agyt; `normalize-note-eol.mjs` is a long-term local workaround for an upstream defect and cannot be deleted until upstream is fixed.
- Rollback: delete `agyt.md` and its row in `index.md`, and restore the two Degradation rules, bug-fix step 1, and the wording of the two DESIGN passages; the normalization script has no dependencies and can be kept independently.
