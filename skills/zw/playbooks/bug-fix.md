# Bug fix

Use when something is broken and the cause is not known yet.

Route key: `bug-fix`. Every delegated leg of this run resolves through `../references/harness/index.md`, and this key is the one its line starts from.

1. Reproduce the failure on the real surface. Mandatory: a failure that will not reproduce stops the playbook here, and no fix is attempted blind. When the real surface is a desktop window and this session reaches no desktop, the deepest headless entry point that reaches the same failure path is the surface: reproduce there, fix it, then add exactly one run on the real desktop before the change is called done. Name the surface that reproduced it and the surface that confirmed it.
2. Bisect to the root cause.
3. Count failed attempts, not effort. When a second fix that rests on the same premise fails the same gate, stop patching: write that premise in one sentence, name the actor that keeps it true, and remove that assignment. Mandatory: the next attempt starts from the removed premise, never from a third patch on the same one.
4. Delegate all hands-on work, including debugging, to subagents, each started with a fresh context window. Hand to `zw-implement` when the fix spans tickets, because a repo-local fix is not what that skill is for.
5. Re-run the same surface, with the original failure in view. The full suite is the last step of the run, once scope is frozen; start it in the background and review while it runs.
6. Write `zw-write-notes-like-deepseek` when the cause was not obvious.
7. Open the change with `opening-a-pr`. Done when the change is open for review.

Reply: what was broken, the root cause, the fix, and how you verified it. Paste the failing-then-passing run verbatim.
