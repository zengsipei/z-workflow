# Runtime forensics

Recommended when a live process holds the answer: something spinning, leaking, or glitching right now.

1. Resolve the capability `runtime-forensics` against `../references/capabilities.md`. Installed: read
   that file at the path it resolved to and follow it as written. Missing: follow steps 2 to 5 here and
   say the upstream shape did not run. Done when the layer that won is named.
2. Capture a real signal from the running process on the matching surface: a profile for a spin, a heap
   snapshot for a leak, an interaction trace for a visual glitch. Done when the artifact is a file, not
   a recollection.
3. Reduce the artifact to the smoking gun in a worker when it is large, and keep the reduced finding in
   the main thread. Done when the finding is one line naming a mechanism.
4. Prove the mechanism before believing it, by instrumenting the live process to confirm the hypothesis
   cheaply. A hypothesis that survived only because it was not tested is not a diagnosis. Done when the
   proof is named.
5. Map the finding to a source location, and hand back. This route is read-only: no fix unless it is
   asked for, and a known cause goes to `bug-fix` or `perf-issue`. Done when no code was changed.

Reply: the signal captured, the reduced finding, how the mechanism was proved, the source location, the
artifact paths, and every skipped step with its reason.
