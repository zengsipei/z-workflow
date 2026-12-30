# Coding standards

How to write here. One heading per surface: what the surface is, the rules that hold it, then the
reference and the caveats that serve it. `DESIGN.md` is the contract; this file is the detail behind
every rule a change has to keep.

## Skill authoring

A skill is one directory under `skills/`, holding a `SKILL.md` body and the resources that body names. These eight rules hold when you write one or change one.

1. Directory name is the skill name: lower case, kebab case, `zw-` prefix. The entry skill is the single exception and is named `zw`. The install check enforces this shape.
2. Frontmatter carries `name` and `description` only, plus `disable-model-invocation: true` for human-invoked skills. No other keys: anything harness-specific belongs in the body. The subset those values stay inside is under Frontmatter subset below, and the Codex policy that has to match the flag under Codex invocation policy; reach them when you write either.
3. `description` has two shapes. Model-invoked: one sentence of rich trigger phrasing ("Use when the user ... mentions ... asks for ..."). Human-invoked: one plain line for a person browsing commands, no trigger lists.
4. Body sections, in this order, omitting any that would be empty:
   - `# <name>` then one sentence on the job.
   - `## Fires when` the trigger, in the user's words.
   - `## Steps` numbered and imperative; each step names its artifact and its done test.
   - `## Artifacts` exact paths from DESIGN.md section 5.
   - `## Done` checkable statements, not adjectives.
   - `## Harness` one case per harness the workflow runs on: DSH, Claude Code, Codex, AGY, plus a profile such as `agyt` when it degrades differently. Say what degrades and how.
   - `## Provenance` one line per source that is a git repo, then what was changed when copying. The line reads ``- Upstream: `owner/repo` at commit `sha`, path `dir/or/file`.`` and names the repo the text was taken from, never a port or a mirror of it. The upstream a skill was ported from gets a line, and so does a repo one rule was borrowed from. A source that is not a git repo, an article for one, is cited in prose with its URL. A skill written here with no source says `- Upstream: none`.
5. No model names, no harness tool names, and no CLI flags in `## Steps`. Those live in `## Harness`.
6. Keep the main file under 120 lines. Push detail into `references/` and name it by relative path in the step that uses it. A pointer that sits only under `## Provenance` protects nothing, because the install check does not scan that section.
7. Artifacts never name file paths or line numbers in their text. Describe interfaces, types, and behaviour, so a ticket written today is still true after a refactor. A ticket refers to its sibling drafts by number (`NN-<slug>`), never by path; a spec names every sibling ticket by the same token, on its `Tickets:` line, or by a relative link.
8. English throughout. No em dashes.

The gate enforces the rules here that a script can read, and `docs/agents/build-and-test.md` has the table of which check holds which rule. Judgement stays with the reviewer: whether a step names its artifact and done test, and whether a model or tool name crept into `## Steps`.

### Frontmatter subset

The shape `name`, `description` and the invocation flag stay inside.

`name` and `description` are non-empty, printable, single-line YAML strings, plain or quoted. Quote values YAML resolves as numbers, booleans, nulls, or timestamps. The optional invocation flag is a lowercase boolean, not a quoted string. Block scalars, collections, tags, anchors, comments, and duplicate keys are outside this subset.

### Codex invocation policy

What the one harness metadata file has to say, so its policy matches the invocation flag.

When `agents/openai.yaml` is present, its block `policy.allow_implicit_invocation` matches the portable invocation mode. Codex defaults this flag to `true`, so human-invoked skills set it to `false` explicitly.

## Scripts

A script here is a checker, a helper a skill calls, or this repo's gate. Zero dependencies for a script written here: node ESM, POSIX shell or bash, nothing to install. Exit non-zero on failure and print what failed and where. Every checker ships fixtures and a `--test` mode that runs them, so a broken checker fails loudly instead of passing silently. A vendored script keeps the runtime it shipped with; the notes checkers are TypeScript and run through `npx tsx`.

## Vendoring

A capability that already exists upstream is vendored, never re-implemented. Three rules keep that honest:

1. Files under `vendor/` are byte-identical to upstream. Never edit one: re-sync it or drop the vendor tree.
2. `VENDOR.md` sits one level above the vendored directory and records each source, every file it left out included, with a sha256 per file. Its form, and why a vendor tree carries no `SKILL.md`, is under Vendor trees below; reach it when you create or re-sync one.
3. `verify-install.mjs` compares the tree against `VENDOR.md` and fails on a mismatch, so an edited copy cannot pass as the original.

The skill that drives a vendored capability names its files by relative path and says what the upstream tool is for, so a reader can switch to the upstream skill without translating anything.

### Vendor trees

What a `VENDOR.md` carries, and the one file a vendor tree must not have.

`VENDOR.md` sits one level above the vendored directory and records each source on an `- Upstream:` line naming the repo, the commit and the path, with a sha256 per file, including every upstream file deliberately left out and why. A vendor tree carries no `SKILL.md`, because an installer rewrites nested skill files; the upstream skill body is cited by URL in the driving skill's `## Provenance` instead.

## Upstream records

Every skill body and every vendor tree records where its text came from, on a line a script can read. `node scripts/upstream-drift.mjs` reads the `- Upstream:` lines and prints which pinned paths moved. Run it before a re-sync and before a release.

### Upstream record and drift

How the drift report reads those lines, and what proves the record.

`node scripts/upstream-drift.mjs` reads every `- Upstream:` line, in a skill's `## Provenance` and in a `VENDOR.md`, and prints which paths moved between the pinned commit and the upstream's head. It also proves the record: a commit the upstream does not have, or a path that commit does not hold, is reported as a problem. It reads the network, so the gate runs only its `--test` and its offline `--records` check.

`Pin`, in `GLOSSARY.md`, is the upstream commit the local text descends from, and it moves forward only when every upstream change up to the new commit was read; reach it when you record or move one.

## Install contract

`npx skills add zengsipei/z-workflow` must produce a complete, runnable workflow on a machine with nothing else installed. `node skills/zw/scripts/verify-install.mjs skills --all` checks that contract: every skill must be discovered and every named resource must ship with it. Reach the rules below when you add, move or drop a path a skill ships.

### Skill resources

How `verify-install.mjs` resolves a resource a skill names, and the converse that every shipped file is named.

Resource paths beginning with `references/`, `scripts/`, `vendor/`, `playbooks/`, or `templates/` start at the owning skill directory.
The `<skill-dir>/` prefix names that same installed directory in a command.
Prefix a resource directory with `./` or `../` to resolve its path from the referring document.
A sibling resource or body, such as `../zw/references/harness/index.md` or `../zw-technical-writing/SKILL.md`, resolves inside the installed skills root.
Other local filename links resolve from the referring Markdown file. First-party Markdown resources are followed recursively, with visited paths stopping reference cycles.
The built-in playbooks are named resources; checking that they ship adds no schema to their prose.
A capability table, `references/capabilities.md`, is a named resource too, and the checker that reads it is named for the same reason.

Target-repo paths, including `<repo>/` paths, and citations under `## Provenance` are not install dependencies.
Vendored resources are checked against `VENDOR.md`, including intentional omissions, rather than interpreting upstream examples as local dependencies.
An operational skill body that depends on another file outside `skills/` breaks the install contract.

The converse holds: every file a skill ships is named by an installed document, so deleting it fails the check. Naming a directory names no file in it, so a file added beside named ones fails until a step names it too.
`SKILL.md`, `agents/` metadata, `vendor/`, `scripts/fixtures/` and dot-entries need no name. A manifest covers a vendor tree, and a script's `--test` covers its fixtures.

## Capabilities

How a route names work it does not own, and what that costs. Reach this when a route step needs a
publisher other than this skill set, or when an upstream file is about to be copied.

A step that needs another publisher names a capability, never a skill from an installed set.
`skills/zw/references/capabilities.md` holds the ladder and two tables;
`skills/zw/scripts/capabilities.mjs` reads the first and checks both.

- The capability table's header is exactly `| Capability | Local | Installed | When missing |`, one row per
  capability. `Local` paths resolve under the skills root, and `Installed` paths under each search
  directory in order, first match winning. `-` means none.
- Every row declares what a missing capability costs. An empty cell fails the check, because a silent
  failure is the one thing the table exists to prevent, and so does a row naming no path at all.
- A name that an upstream body uses goes in the second table, with what it resolves to here. A name in
  neither table is a skipped step carrying its reason.
- Copying upstream prose into a route is the thing this forbids. The table names the file, the route
  reads it at the price of one open, and the upstream keeps its own edits.
- Vendoring is for a byte-identical asset only: a checker, a CLI, an agent definition. The split is what
  D2 says, and the reason is that an executable copy cannot be replaced by a read.

