# AGENTS.md

`z-workflow` is one person's portable agent workflow: a small set of skills plus zero-dependency check scripts, written to live in the `.agents/skills` convention so every harness reads the same files. `DESIGN.md` is the contract; this file is the route to how to keep to it.

## Read first

| If you are | Read | For |
|---|---|---|
| writing or changing a skill | `docs/coding-standards.md`, Skill authoring | the eight rules, with Frontmatter subset and Codex invocation policy under them |
| adding, moving or dropping a file a skill ships | `docs/coding-standards.md`, Skill resources under Install contract | what must ship with a skill, and what must name it |
| vendoring or re-syncing an upstream | `docs/coding-standards.md`, Vendoring | the three vendor rules, Vendor trees, and Upstream record and drift |
| running the gate or adding a check | `docs/agents/build-and-test.md`, Full gate and Rule to enforcer; `docs/coding-standards.md`, Scripts | the steps in order, the check that holds each rule, and the rules a new script keeps |
| looking up a decision, an artifact path or the tree | `DESIGN.md`, sections 2, 3 and 5 | what was settled, where a file or directory goes, where an artifact lands |
| the vocabulary | `GLOSSARY.md`, Language | Skill, Playbook, Pin and the rest |

## Gate

`sh scripts/gate.sh` is the one command. It stops at the first failure and names the command that failed; `docs/agents/build-and-test.md` has the steps and the rule each check enforces, so reach it when a check fails or you add one.

## Guards

- A skill needs its line in the frozen list, `DESIGN.md` section 4, before it exists; a skill that no longer earns its place is deleted, not left dormant.
- A file under `vendor/` is never edited: re-sync it or drop the vendor tree.
- A skill body depends on no file outside `skills/`.
- English, no em dashes.
