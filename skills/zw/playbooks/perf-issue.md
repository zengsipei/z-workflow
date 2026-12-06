# Perf issue

Recommended when one number is wrong and the fix has to be tied to a measurement.

1. Resolve the capability `perf-issue` against `../references/capabilities.md`. Installed: read that
   file at the path it resolved to and follow it as written. Missing: follow steps 2 to 6 here, and say
   in the reply that the upstream shape did not run. Done when the layer that won is named.
2. Capture a baseline on the real surface first, and vet it against the benchmark discipline in the
   names table rather than trusting one run. Done when the baseline number and its artifact path exist.
3. Order the candidate fixes cheapest first: do not do it, do not do it twice, do it less, do it later,
   do it concurrently, do it cheaper. Stop at the first one that meets the target. Done when each
   attempt names its position in that order.
4. Ground the hypothesis by explaining the code path before changing it, and never claim a ceiling that
   was not measured. Done when the hypothesis names a mechanism rather than a technique.
5. One change per attempt, verified before the next, with the post-fix measurement captured the same way
   as the baseline. An inconclusive run or a read on the wrong surface is a fail, not a pass. Done when
   every attempt has before and after numbers.
6. Cite the measurement where the change lands, and hand a sustained loop to `hillclimb` instead of
   repeating this route. Done when the reply carries the number.

7. Open the change with `opening-a-pr`, carrying the before and after numbers as its evidence. Done when the change is open for review.

Reply: the baseline number, the post-fix number, the delta, the artifact path, and every skipped step
with its reason.
