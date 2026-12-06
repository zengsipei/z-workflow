# Hillclimb

Recommended for sustained improvement of one measurable thing against a target. A one-off fix is Bug
fix or a perf issue, not this route.

1. Resolve the capability `hillclimb` against `../references/capabilities.md`. Installed: read that
   file at the path it resolved to and follow it as written. Missing: follow steps 2 to 6 here and say
   the upstream shape did not run. Done when the layer that won is named.
2. Name one metric, the direction that counts as better, and a stop predicate that pairs a target with a
   floor on attempts, so a lucky early win cannot end the run. Ground the workload first: a case that
   does not reproduce the complaint gets the reproduction fixed, not a hill climbed. Done when the
   predicate is one checkable line.
3. Build the harness, prove it separates the target case from the easy ones, then freeze it and record
   the baseline and a green run of the tests that must keep passing. Done when one repeatable command
   emits the metric.
4. Keep the decision log through the `run-log` capability: one row per attempt with the hypothesis, the
   change, the before and after numbers, the test state and the verdict. Read it before each attempt.
   Done when every attempt has a row, kept or reverted.
5. One hypothesis per iteration, grounded in a mechanism rather than a technique. Measure, run the
   regression gate, and keep the change only when the metric moves past noise and the gate stays green.
   Otherwise revert it in full, because a tweak that might help is not a keep. Done when each iteration
   ended in a check.
6. Push past the first plateau: a run of rejects means pivoting the category, combining near misses or
   re-reading the source. Correctness outranks the number, so a win that breaks behaviour is reverted
   and a simplification that holds the number is kept. Done when the reply says which happened.
7. Borrow only the wake mechanism from `autonomous-run` for an unattended run, never its stop rule.
   Done when the run stops on this route's predicate.

8. Open the change with `opening-a-pr` for each accepted attempt. Done when the change is open for review.

Reply: the metric, the predicate and whether it holds, the baseline, the attempts with their verdicts,
what was kept and reverted, the log path, and every skipped step with its reason.
