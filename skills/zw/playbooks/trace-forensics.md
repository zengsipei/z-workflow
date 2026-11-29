# Trace forensics

Recommended when the capture already exists and the diagnosis comes from the artifact rather than from a
live process.

1. Resolve the capability `trace-forensics` against `../references/capabilities.md`. Installed: read
   that file at the path it resolved to and follow it as written. Missing: follow steps 2 to 5 here and
   say the upstream shape did not run. Done when the layer that won is named.
2. Identify the artifact's format and load it with a tool that fits it. The artifact is a fixed dataset:
   read it rather than re-running the program that produced it. Done when the format is named.
3. Transform it into something queryable, one row per sample, frame or node, before reading any of it.
   Done when the artifact answers queries.
4. Narrow to the cause: the frames holding the most time with the call tree walked to the hot path, the
   retainer chain from a leaked object to a root, or the thread stuck on-CPU with its wait reason. Done
   when the cause is one row's worth of evidence.
5. Attribute it to source through the artifact's own symbols. A frame with no source mapping is not yet a
   diagnosis: resolve the symbols or say the artifact does not carry them. A paired before and after
   capture confirms it; without one, the finding is the strongest hypothesis the artifact supports.
   Done when the reply says which of the two it is.

Reply: the artifact and its format, the reduced finding, the source location, the artifact paths,
whether a paired capture confirmed it, and every skipped step with its reason.
