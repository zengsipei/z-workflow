# agyt adapter

agyt is AGY started by `codex-tunnel` against a remote workspace. The tunnel host disables the subagent
tools and the desktop surfaces a native AGY session keeps, so this file governs that profile only. A
native AGY session has `invoke_subagent`, `define_subagent` and `swarm` and is governed by
[agy.md](agy.md); nothing here applies to it. The portable part of delegation is in `index.md`; what
follows is only what the tunnel changes.

## No delegation

There is no child to call and no route to resolve:

```text
Call: none
Route source: none
```

The key table needs no `agyt` section, because `role-route.mjs` is never asked for a route in this
profile. Every fan-out leg runs on the main thread, and a route that needs a child cannot be replaced
by the main thread wearing two hats. Write the four throughput checkpoints anyway, with the fan-out
dimension carrying `n/a: no delegation in this profile`, and say in the reply that the run was
sequential.

## Independent legs

A leg whose result only means something from a context that did not write the code, such as
`review-standards`, `review-spec` or `independent-verifier`, has no sequential substitute: run on the
main thread, it reports what the writer already believed. The substitute is a second session, not a
second pass:

1. At the milestone the run names, start a fresh agyt session instead of another turn in this one.
2. Give it only the fixed point, the spec and the diff: `git diff <fixed-point>...HEAD` and
   `git log <fixed-point>..HEAD --oneline`.
3. Use a different model family for that session when the tunnel offers one, and say which ran.
4. Paste its two reports into the reply beside the change they review.

Not done: the reply writes `independent review: INCONCLUSIVE (no fresh context)` and the change stays
unverified. A review run in the writing session is never reported as independent.

## Questions

There is no desktop panel to click. Ask through the harness's question tool when the session mounts
one, otherwise as a numbered list in the reply with the recommended option first, and keep it to one
round ordered by blast radius: the question whose answer overturns the branch goes first.

## Remote workspace

The tree sits on the far side of a tunnel, so every round trip is paid in full and a blind search is
paid twice.

- Locate before reading: one search wide enough to settle it beats five narrow guesses. Search the
  package, not the repository.
- Run the gate and the test suite on the machine that holds the tree, in the background when the run
  outlasts the foreground deadline, and read the reduced output rather than the full log.
- A desktop window is not reachable from this session. When the target is a desktop GUI application,
  reproduce through the deepest headless entry point that reaches the same failure path, fix it
  there, and add exactly one run on the real desktop once a machine with one is available.
  `playbooks/bug-fix.md` carries that case under its reproduction step.

## Wake

The tunnel supplies no loop construct. For an autonomous route, name the wake mechanism the session
actually mounts, or state the gap in the reply and stop. A sleep loop is never the mechanism.
