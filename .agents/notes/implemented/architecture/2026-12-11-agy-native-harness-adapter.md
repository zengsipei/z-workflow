# Agent Note: Native AGY gets its own adapter, with model tiers in a fixed slot

Status: implemented

## Problem

The earlier note [2026-12-11-agyt-profile-adapter](../process/2026-12-11-agyt-profile-adapter.md) split out the `agyt` profile: an AGY session started by `codex-tunnel` has delegation disabled and a workspace behind SSH. That note recorded that a native AGY session keeps `invoke_subagent`, `define_subagent` and `swarm`, but no adapter file existed for that harness: `index.md` listed no `agy` row, `role-route.mjs` accepted only `dsh`, `claude-code` and `codex`, and `~/.agents/zw-roles.md` had no `## agy` section to write.

Native AGY's per-child surface differs from every other harness. `invoke_subagent` has no provider field, no effort field, and its `Model` parameter accepts only four tiers: `inherit`, `flash_lite`, `flash` and `pro`. A key table line is `<provider> <model> [effort]`, so without a defined slot for this harness a user line either fails `--check` or silently means a model the tool does not have. Every skill `## Harness` block also named only DSH, Claude Code, Codex and the `agyt` profile, so a native AGY session read no fallback for its own delegation.

## Decision

Six connected changes land together:

1. `skills/zw/references/harness/agy.md` is the native AGY adapter. It applies when the session exposes `invoke_subagent`, `define_subagent` and `swarm`; the `codex-tunnel` profile stays in `agyt.md`, and both files point at each other. `index.md` adds an `agy` row to the Adapters table with the key table as its route source and keeps the `agyt` row as a profile with no child to route. The adapter covers the call shape, the four tiers, the main-thread split (plan, review verdict and verification stay on the main thread; fan out only for at least three subtasks on disjoint settled files, or an independent review or scan), the delegate-unavailable degradation, and INCONCLUSIVE when an independence leg never ran in a fresh context.
2. `role-route.mjs` accepts `agy` as a harness. The `## agy` section writes the fixed word `tier` in the provider slot, followed by one of the four tiers (`how-explorer: tier flash_lite`). `--check` refuses any other provider word, a tier outside the four, and a third token: there is no effort slot, and the global `budget:` never fills one for this harness. A panel holds several `tier` entries, a bare `inherit` suppresses the override, and `tier inherit` is a model route that passes `Model: inherit`. Because `tier inherit` supplies no route of its own, `--preview` and `--setup` still require at least one route whose tier is one of the other three. `--init` writes an `agy` template without a `budget:` line, since no `agy` line can use one. Self-tests cover the parse, resolve, panel, refusals, init, setup, list and shift paths.
3. `roles.md` documents the `agy` section shape, the fixed `tier` word, the no-effort rule, and that `default` has no place there. Its First use step says an `agy` line carries its tier alone and that a tier is not a family, so `independent-verifier` picks a different tier and the reply says the family is unconfirmed. Its Manual setup step names the `invoke_subagent` schema as the source of the four tiers. Lazy initialization itself is unchanged: a missing section triggers the shared four steps with `--harness agy`, and a section is written only from tiers the live schema lists; `agy models` slugs are for the command line and are never valid in the section.
4. Every skill `## Harness` block that existed gets an `agy` case (21 skills). `scripts/verify-authoring.mjs` now requires AGY alongside DSH, Claude Code and Codex, matched as a whole word case-insensitively and not adjacent to a path separator or extension, so neither `agyt` nor a path such as `../zw/references/harness/agy.md` satisfies it. Self-test fixtures cover both confusions.
5. `DESIGN.md` section 7, `docs/coding-standards.md` rule 4, `README.md` and `docs/agents/build-and-test.md` carry the same four-harness wording and the `agy` versus `agyt` boundary.
6. This note records the trade-offs.

## Alternatives considered

### Why not let `agyt.md` cover the native session as well?
It is one fewer file and keeps the AGY name in one place. It loses because the tunnel profile's defects are host configuration, not an AGY capability limit: native AGY does delegate, and writing its absence into a shared file would push the tunnel's no-delegation degradation onto a session that has `invoke_subagent`. The original note left native AGY unbound on purpose for that reason.

### Why not write the tier alone in the `agy` section, with no fixed provider word?
A line such as `how-explorer: flash_lite` reads naturally and carries no dead token. It loses for the same reason as the Claude Code placeholder in [2026-11-26-claude-code-adapter-placeholder-provider](./2026-11-26-claude-code-adapter-placeholder-provider.md): the `tier` word is what makes one line format serve every harness and tells a reader that the token is a tier rather than a model id. A DSH line pasted under `## agy` then fails loudly instead of resolving to a model the tool does not have.

### Why not map an effort token onto tiers, or reuse `budget:` to pick a tier?
It would let the existing `--shift` machinery move an `agy` route along a ladder. It loses because `invoke_subagent` has no effort field, so the mapping would be invented here: a field that is silently dropped or turned into a different tier misreports what the tool was asked to do. An `agy` line therefore has no effort slot, `budget:` never reaches it, and `--shift` is a documented no-op.

### Why not accept `agy models` slugs, as the other harnesses accept exact ids?
The CLI can pass a slug to `agy -p --model`. It loses because `invoke_subagent`'s `Model` parameter accepts only the four tiers; a slug in the section would pass `--check` only to be rejected at spawn, or be silently remapped. The adapter says the slugs are for the command line and not for the table.

### Why not leave AGY optional in `verify-authoring.mjs`?
Only DSH, Claude Code and Codex were required, so adding the case to the 21 skills would have been enough. It loses because DESIGN section 7 and coding-standards rule 4 promise one `## Harness` case per harness the workflow runs on, and an unchecked case is the one a new skill forgets. A whole-word match that rejects path tokens keeps a block that names only `agyt` or only the adapter path from passing as a case.

### Why not run an independence leg on the main thread when `invoke_subagent` is absent?
It costs nothing and closes the run without an INCONCLUSIVE mark. It loses because a same-context review reports what the writer already believed; the shared degradation rule in `index.md` already refuses that substitute for `review-standards`, `review-spec` and `independent-verifier`.

## Consequences

- Native AGY has a named adapter, a `## agy` key table section with first-use setup, tier validation in `--check`, and self-tests for the resolver. The boundary with the tunnel profile is stated in three files instead of implied by one sentence.
- A tier is not a model family. `invoke_subagent` picks tiers, so an `independent-verifier` line can pick a different tier but cannot prove a different vendor; the adapter requires the reply to say the family is unconfirmed.
- `agy` and `agyt` remain prose-distinguished: no checker can tell which form the current session is, so a session that should read `agy.md` and reads `agyt.md` (or the reverse) still depends on the agent checking for `invoke_subagent`.
- The `agy` section cannot express an effort; if Antigravity adds one later, `--check` and the adapter must change together instead of a stale token being ignored.
- Rollback: delete `agy.md` and its `index.md` row; remove the `agy` entry from `HARNESSES`, `FIXED_PROVIDER` and `NO_EFFORT_HARNESSES`, drop the `AGY_TIERS` rule and their self-tests; drop the `agy` bullet from `roles.md` and the 21 skill `## Harness` blocks; restore the three-harness wording in the four docs and drop AGY from `verify-authoring.mjs`.

## Verification

`sh scripts/gate.sh`, `node skills/zw/scripts/verify-install.mjs --all skills`, `node skills/zw/scripts/role-route.mjs --test` and `node scripts/verify-authoring.mjs --test` all pass. Hand probes confirmed that `tier flash_lite` resolves with no effort, that `tier turbo` and a third token fail `--check` with their line numbers, that `--init --harness agy` writes an `agy` template with no budget line, and that an `agy` proposal of only `tier inherit` is refused before a section is written.
