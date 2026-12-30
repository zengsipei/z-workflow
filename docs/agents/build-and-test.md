# Build and test

z-workflow ships Markdown, Node ESM helpers, and two shell scripts. Tests run directly from source.
There are no workspace packages, generated bundles, build prerequisites, or dependency installation for the self-authored scripts.

## Focused checks

Each helper's `--test` mode runs its fixtures. Use the affected helper's mode during a fix.
Run an install regression through `verify-install.mjs <skills-root>` and an artifact regression through `verify-artifacts.mjs <repo-root>`.
Add `--all` when the root is this repo's own `skills/` tree, so a directory outside the `zw` namespace is judged instead of skipped.
Without the flag the install check judges only `zw` and `zw-*`, the scope for an installed root that other skill sets share.
Those CLIs are the verification route for checker changes.

## Full gate

```sh
sh scripts/gate.sh
```

The script runs these steps in order and stops at the first failure, naming the command that failed:

1. The eight self-tests: `verify-install.mjs`, `verify-artifacts.mjs`, `playbooks.mjs`, `capabilities.mjs`, `role-route.mjs`, `zw-how`'s `coverage.mjs`, `scripts/upstream-drift.mjs` and `scripts/verify-authoring.mjs`, each with `--test`.
2. The capability-table check (`skills/zw/scripts/capabilities.mjs --check`), the install check on `skills/` with `--all`, which is this repo's own gate, the authoring check on every skill, and the offline check of every `- Upstream:` line.
3. The artifact check on this repo.
4. The three vendored notes checkers under `skills/zw-write-notes-like-deepseek/vendor/write-notes-like-deepseek/scripts/`, `verify-agent-note-tree.ts`, `verify-agent-note-format.ts` and `verify-archived-agent-notes.ts`, through `npx --yes tsx`.
5. The installer's syntax check, its self-test under temporary home directories, and its dry run.

CI runs the same script on every push to `main` and on every pull request, from `.github/workflows/gate.yml`.
The script is the list. Add a check there, and both a local run and CI pick it up.

The notes checkers retain upstream's TypeScript runtime. `npx --yes tsx` needs network access on an uncached first run, and the `--yes` is what keeps a shell with no terminal from stopping on the install prompt.
A run on this machine takes well under a minute with tsx cached.
The installer dry run reports destinations without replacing links. Run from a worktree, it reports every installed link as pointing at another checkout and changes nothing, which is the intended answer: the installed links belong to the main checkout.

Also verify a temporary installation made of skill symlinks when changing skill discovery or resource resolution.
An install check proves packaging and integrity. It does not prove a complete DSH, Claude Code, Codex or AGY task run.

## Rule to enforcer

One row per mechanical rule this repo keeps, with what enforces it. A rule that is missing here has no enforcer yet.

| Rule | Enforcer | Runs in |
|---|---|---|
| A skill directory is named `zw` or `zw-<kebab-case>`, and its frontmatter name matches | `verify-install.mjs` | the gate |
| Frontmatter stays in the portable subset, and Codex policy matches the invocation mode | `verify-install.mjs` | the gate |
| Every named resource ships, and every shipped file is named by an installed document | `verify-install.mjs` | the gate |
| Capability rows resolve and are unique, a local path exists, and a declared missing step is present | `skills/zw/scripts/capabilities.mjs --check` | the gate |
| A skill directory may be a symlink and an empty skills root is valid, while a broken skill link fails the check | `verify-install.mjs` | the gate |
| A skill body has its title, its sections in order and a Harness section with one case per harness (DSH, Claude Code, Codex, AGY), stays under 120 lines, keeps CLI flags out of `## Steps`, and has no em dash | `scripts/verify-authoring.mjs` | the gate |
| A model-invoked description starts "Use when", and a human-invoked one does not | `scripts/verify-authoring.mjs` | the gate |
| Every skill records its source as an `- Upstream:` line in the fixed form, or says none | `scripts/upstream-drift.mjs --records` | the gate |
| A vendored file matches its `VENDOR.md` hash, and an omitted file is absent | `verify-install.mjs` | the gate |
| A note tree passes upstream's own tree, format and archive checks, and no note rule is added here | the vendored write-notes-like-deepseek checkers | the gate |
| A draft written from the spec and ticket templates passes the artifact check | `verify-artifacts.mjs --test` | the gate |
| A ticket's blockers exist and carry lower numbers, and a spec names its sibling tickets | `verify-artifacts.mjs` | the target repo, in the closing step |
| A spec or a ticket names no file path and no line number | `verify-artifacts.mjs` | the target repo, in the closing step |
| The artifact check runs beside the notes gate in `zw`'s closing step and `zw-implement`'s last step, and a repo that skips either one is unverified, not clean | `verify-artifacts.mjs` and the notes checkers | the target repo |
| A feature under `.scratch/` holds only `spec.md`, `map.md` and `tickets/NN-<slug>.md`, so a draft the checker cannot read fails instead of passing unread | `verify-artifacts.mjs` | the target repo, in the closing step |
| Where the repo names a tracker, an approved ticket exists as an issue and the spec's `Tickets:` line names its `#<n>` | `verify-artifacts.mjs` with its published mode | the target repo, after publishing |
| A fixture the artifact checker ships is one its self-test depends on | `verify-artifacts.mjs --test` | the gate |
| Every `- Upstream:` line names a commit the upstream has and a path that commit holds | `scripts/upstream-drift.mjs` | on demand, with the network |
| Re-running the installer converges, a dry run changes nothing, and it never takes a link from a live checkout or removes another checkout's | `link-skills.sh --test` | the gate |
