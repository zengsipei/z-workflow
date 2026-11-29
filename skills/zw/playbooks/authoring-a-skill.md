# Authoring a skill

Recommended when a skill is written or changed, here or in a repo that carries its own.

1. Resolve the capability `authoring-a-skill` against `../references/capabilities.md`. Installed: read
   that file at the path it resolved to and follow it as written. Missing: follow steps 2 to 5 here and
   say the upstream shape did not run. Done when the layer that won is named.
2. Apply the standard the target repo already has. A repo with a skill-writing standard follows it; a
   repo without one follows the four rules in this step: the directory name is the skill name, the
   frontmatter carries only a name and a description plus the invocation flag, the description matches
   the invocation mode, and every resource the body names ships beside it. Done when the standard in
   force is named.
3. Keep only prose that changes a decision: tell it what to do, and drop the reason when the do is
   clear. When in doubt, delete. Done when no paragraph survives purely as explanation.
4. Check the skill mechanically before claiming it works: its referenced files exist, its cross-skill
   links resolve, and its frontmatter parses. Done when the check ran and its output is in the reply.
5. Add test cases only where the skill is structural. A skill whose value is judgement gets none. Done
   when the reply says which it is.

Reply: the skill and what it is for, the standard applied, the check output, whether test cases were
added, and every skipped step with its reason.
