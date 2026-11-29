# AGENTS.md

## What this repo is

`z-workflow` is one person's portable agent workflow: a small set of skills plus zero-dependency check scripts, written to live in the `.agents/skills` convention so every harness reads the same files. `DESIGN.md` is the contract; this file is how to keep to it.

Where a file belongs: `DESIGN.md` section 3, the layout one line per path, reached when you add a file or a directory. The skill inventory in `DESIGN.md` section 4 is the frozen list: adding a skill needs a line in that table first, and a skill that no longer earns its place is deleted, not left dormant.
`docs/coding-standards.md` is the how-to-write-here reference behind the rules below, one heading under the rule it serves. Reach it before writing a skill's frontmatter or `agents/` metadata, before adding, moving or dropping a path a skill ships, and before vendoring or re-syncing an upstream.

## Skill authoring rules

1. Directory name is the skill name: lower case, kebab case, `zw-` prefix. The entry skill is the single exception and is named `zw`. The install check enforces this shape.
2. Frontmatter carries `name` and `description` only, plus `disable-model-invocation: true` for human-invoked skills. No other keys: anything harness-specific belongs in the body. The subset those values stay inside is in `docs/coding-standards.md` under Frontmatter subset, and the Codex policy that has to match the flag under Codex invocation policy; reach them when you write either.
3. `description` has two shapes. Model-invoked: one sentence of rich trigger phrasing ("Use when the user ... mentions ... asks for ..."). Human-invoked: one plain line for a person browsing commands, no trigger lists.
4. Body sections, in this order, omitting any that would be empty:
   - `# <name>` then one sentence on the job.
   - `## Fires when` the trigger, in the user's words.
   - `## Steps` numbered and imperative; each step names its artifact and its done test.
   - `## Artifacts` exact paths from DESIGN.md section 5.
   - `## Done` checkable statements, not adjectives.
   - `## Harness` the three cases: DSH, Claude Code, Codex. Say what degrades and how.
   - `## Provenance` one line per source that is a git repo, then what was changed when copying. The line reads ``- Upstream: `owner/repo` at commit `sha`, path `dir/or/file`.`` and names the repo the text was taken from, never a port or a mirror of it. The upstream a skill was ported from gets a line, and so does a repo one rule was borrowed from. A source that is not a git repo, an article for one, is cited in prose with its URL. A skill written here with no source says `- Upstream: none`.
5. No model names, no harness tool names, and no CLI flags in `## Steps`. Those live in `## Harness`.
6. Keep the main file under 120 lines. Push detail into `references/` and name it by relative path in the step that uses it. A pointer that sits only under `## Provenance` protects nothing, because the install check does not scan that section.
7. Artifacts never name file paths or line numbers in their text. Describe interfaces, types, and behaviour, so a ticket written today is still true after a refactor. A ticket refers to its sibling drafts by number (`NN-<slug>`), never by path; a spec names every sibling ticket by the same token, on its `Tickets:` line, or by a relative link.
8. English throughout. No em dashes.

The gate enforces the rules here that a script can read, and `docs/agents/build-and-test.md` has the table of which check holds which rule. Judgement stays with the reviewer: whether a step names its artifact and done test, and whether a model or tool name crept into `## Steps`.

## Script rules

Zero dependencies for a script written here: node ESM or POSIX shell, nothing to install. Exit non-zero on failure and print what failed and where. Every checker ships fixtures and a `--test` mode that runs them, so a broken checker fails loudly instead of passing silently. A vendored script keeps the runtime it shipped with; the notes checkers are TypeScript and run through `npx tsx`.

## Vendoring

A capability that already exists upstream is vendored, never re-implemented. Three rules keep that honest:

1. Files under `vendor/` are byte-identical to upstream. Never edit one: re-sync it or drop the vendor tree.
2. `VENDOR.md` sits one level above the vendored directory and records each source, every file it left out included, with a sha256 per file. Its form, and why a vendor tree carries no `SKILL.md`, is in `docs/coding-standards.md` under Vendor trees; reach it when you create or re-sync one.
3. `verify-install.mjs` compares the tree against `VENDOR.md` and fails on a mismatch, so an edited copy cannot pass as the original.

The skill that drives a vendored capability names its files by relative path and says what the upstream tool is for, so a reader can switch to the upstream skill without translating anything.

## Upstream drift

`node scripts/upstream-drift.mjs` reads the `- Upstream:` lines and prints which pinned paths moved. Run it before a re-sync and before a release; how it reads the lines and proves the record is in `docs/coding-standards.md` under Upstream record and drift, reached when a record or a pin is in question.

## Gates

`sh scripts/gate.sh` is the one command. `docs/agents/build-and-test.md` has the steps and the rule each check enforces; reach it when a check fails or you add one.

## Install contract

`npx skills add zengsipei/z-workflow` must produce a complete, runnable workflow on a machine with nothing else installed.
`node skills/zw/scripts/verify-install.mjs skills --all` checks that contract: every skill must be discovered and every named resource must ship with it. How a resource path resolves, and the converse that every shipped file is named, is in `docs/coding-standards.md` under Skill resources; reach it when you add, move or drop a path a skill ships.
