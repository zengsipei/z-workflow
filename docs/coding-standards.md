# Coding standards

The reference behind the authoring rules in `AGENTS.md`. `AGENTS.md` states each rule in a line and
points here for the detail, so one heading sits under one rule, and you reach it only when you are
editing that surface.

## Frontmatter subset

The detail behind rule 2 in `AGENTS.md`, the two text fields half.

`name` and `description` are non-empty, printable, single-line YAML strings, plain or quoted. Quote values YAML resolves as numbers, booleans, nulls, or timestamps. The optional invocation flag is a lowercase boolean, not a quoted string. Block scalars, collections, tags, anchors, comments, and duplicate keys are outside this subset.

## Codex invocation policy

The detail behind rule 2 in `AGENTS.md`, the harness metadata half.

When `agents/openai.yaml` is present, its block `policy.allow_implicit_invocation` matches the portable invocation mode. Codex defaults this flag to `true`, so human-invoked skills set it to `false` explicitly.

## Skill resources

The detail behind the install contract in `AGENTS.md`. `node skills/zw/scripts/verify-install.mjs skills --all` resolves every resource a skill names against these rules.

Resource paths beginning with `references/`, `scripts/`, `vendor/`, `playbooks/`, or `templates/` start at the owning skill directory.
The `<skill-dir>/` prefix names that same installed directory in a command.
Prefix a resource directory with `./` or `../` to resolve its path from the referring document.
A sibling resource or body, such as `../zw/references/harness/index.md` or `../zw-technical-writing/SKILL.md`, resolves inside the installed skills root.
Other local filename links resolve from the referring Markdown file. First-party Markdown resources are followed recursively, with visited paths stopping reference cycles.
The five built-in playbooks are named resources; checking that they ship adds no schema to their prose.

Target-repo paths, including `<repo>/` paths, and citations under `## Provenance` are not install dependencies.
Vendored resources are checked against `VENDOR.md`, including intentional omissions, rather than interpreting upstream examples as local dependencies.
An operational skill body that depends on another file outside `skills/` breaks the install contract.

The converse holds: every file a skill ships is named by an installed document, so deleting it fails the check. Naming a directory names no file in it, so a file added beside named ones fails until a step names it too.
`SKILL.md`, `agents/` metadata, `vendor/`, `scripts/fixtures/` and dot-entries need no name. A manifest covers a vendor tree, and a script's `--test` covers its fixtures.

## Vendor trees

The detail behind vendoring rule 2 in `AGENTS.md`.

`VENDOR.md` sits one level above the vendored directory and records each source as an `- Upstream:` line in the Provenance form, with a sha256 per file, including every upstream file deliberately left out and why. A vendor tree carries no `SKILL.md`, because an installer rewrites nested skill files; the upstream skill body is cited by URL in the driving skill's `## Provenance` instead.

## Upstream record and drift

The mechanism behind the drift instruction in `AGENTS.md`.

`node scripts/upstream-drift.mjs` reads every `- Upstream:` line, in a skill's `## Provenance` and in a `VENDOR.md`, and prints which paths moved between the pinned commit and the upstream's head. It also proves the record: a commit the upstream does not have, or a path that commit does not hold, is reported as a problem. It reads the network, so the gate runs only its `--test` and its offline `--records` check.

`Pin`, in `GLOSSARY.md`, is the upstream commit the local text descends from, and it moves forward only when every upstream change up to the new commit was read; reach it when you record or move one.
