# Eval

Recommended when two variants have to be compared rather than guessed at: a prompt, a skill, a model, a
workflow.

1. Resolve the capability `eval` against `../references/capabilities.md`. Installed: read that file at
   the path it resolved to and follow it as written, blinding rules included. Missing: follow steps 2 to
   6 here and say the upstream shape did not run. Done when the layer that won is named.
2. Frame the question: what variant is under test, and what behaviour counts as success. Write three to
   six concrete rubric criteria for the judge only. Done when the rubric exists and no candidate has
   seen it.
3. Hold the blinding. Nothing names the experiment to a candidate: no file, directory or prompt says
   eval, test, judge, score, or that other candidates exist. The candidate prompt reads like a request a
   user would type, and never asks it to report which rules it followed. The judge sees outputs by a
   plain label, never a model name. Done when each of those is true of the setup.
4. Run one sanitized working directory per candidate, the same prompt to each, each on its own route
   key. Done when every candidate ran on the same prompt and its own tree.
5. Judge once, blind, on a route key from a family the candidates did not use. Comparing two variants
   means one pass scoring both sets on one scale. Done when the verdict names no candidate by model.
6. Read every output yourself and grade rule-following from the files the candidate actually opened and
   the shape of the result, never from its own claims. Disagreement with the judge means a bias or an
   ambiguous rubric, and it is resolved rather than averaged. Done when the reply states the synthesis.

Reply: the variant under test, the rubric, per-candidate notes, the judge's verdict, the synthesis, and
whether the variant earns promotion.
