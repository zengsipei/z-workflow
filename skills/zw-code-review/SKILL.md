---
name: zw-code-review
description: Use when a change is finished and needs review before it lands, when the user asks to review a diff or a branch, or when a spec and the code may disagree; reviews the Standards and the Spec axes side by side.
---

# zw-code-review

Reviews a diff along two axes, Standards and Spec, so a change that is well written but wrong, or right but off-standard, cannot hide one failure behind the other.

## Fires when

The user asks to review a branch, a PR, or work-in-progress changes, or says "review since X".

## Steps

1. Pin the fixed point from what the user said. Confirm it resolves and the diff is non-empty; stop here on a bad ref or an empty diff.
2. Find the spec source, in order: issue references in commit messages, a path the user passed, a spec file matching the branch or feature, then ask the user. If there is no spec, the Spec review reports "no spec available".
3. Find the standards sources: every repo file that documents how code should be written, plus the smell baseline in references/smell-baseline.md. A documented repo standard overrides the baseline. When the caller names the metric gate, the standards review also reports it from references/metric-gates.md: the three numbers before and after, with the repo's own threshold or none. An overage is a finding, not a verdict.
4. Run the two reviews in parallel, each in a fresh context, on the briefs in references/axes.md. The Standards review checks the diff against the standards sources and the baseline; the Spec review checks the diff against the spec. Each finding quotes the rule or spec line it violates.
5. Present the two reports side by side under Standards and Spec. Do not merge or rerank them. End with one line: findings per axis and the worst issue within each axis, then let step 6 state the verdict.
6. The review can block the change, and it can close a finding only with evidence: `not a defect` needs the behaviour the code actually has, and `cannot reproduce` needs the route attempted. A finding closed on assertion alone stays open and the reply says so.

## Done

- The fixed point resolved and the diff was non-empty before any review ran.
- Two separate reports exist, one per axis.
- The reply ends with a one-line summary per axis, not a single winner across axes.
- The verdict is one of passed, passed with findings closed by evidence, or blocked, and every closure names its evidence.

## Harness

- DSH: run the two reviews as parallel children on the `review-standards` and `review-spec` keys, and an independent check of a finished change on the `independent-verifier` key, which stays off the writer's family through `../zw/references/harness/index.md`; capture the diff with git diff --merge-base <fixed-point> plus git ls-files --others --exclude-standard for untracked files, and the commits with git log <fixed-point>..HEAD --oneline.
- Claude Code: run the two reviews as parallel Task calls with the same commands.
- Codex: run Standards and Spec as fresh children on `review-standards` and `review-spec`. Use `../zw/references/harness/codex.md` for routing and report when either review was not fresh.
- agy: run Standards and Spec as fresh children on `review-standards` and `review-spec` through `../zw/references/harness/agy.md`; a tier is not a model family, so name the tier that ran and report INCONCLUSIVE when a review ran in the writing context.

## Provenance

- Upstream: `mattpocock/skills` at commit `688f28b`, path `skills/engineering/code-review`.
- Changed: kept the two-axis split and the repo-overrides-baseline rule; moved the review briefs into references/axes.md and the smell list into references/smell-baseline.md.
- Veto and evidence-to-close added 2026-11-14 from poteto, `Loops You Can Trust` (x.com/poteto/status/2069824386283319343): every stage in a trustworthy loop can stop the line, and a rejection is an outcome rather than a failure.
- Upstream: `unclebob/ub-mode` at commit `3da62bf`, path `SKILL.md`. Metric gate added 2026-11-18 from its sections `Crapper`, `Dryer` and `Mutator`: the three numbers are evidence and the threshold stays the repo's own, so an overage is a finding rather than a refusal.
