---
name: zw-technical-writing
description: The writing standard for technical text, covering the document mode, the sentence rules, the load limits, disambiguation, and PR and commit text.
disable-model-invocation: true
---

# zw-technical-writing

Write technical text a tired engineer understands on the first read.

## Fires when

The user invokes this skill directly, for a doc, README, RFC, PR body, commit message, review reply, or error string that is being written or reviewed. Two neighbours own the jobs beside this one: `zw-unslop` owns the catalog of tells that make text read machine-written, including the formatting tells, and `zw-no-comments` owns code comments and nothing else. Take this skill for the document mode, the sentences, and the repo specifics, and bring the other two in beside it when the text needs their passes.

## Steps

1. Cut every word that does no work, use the short everyday word ("use", not "utilize"), and when a rule makes a sentence worse, fix the sentence another way or leave it alone. Write the real symbol, file, flag, or command name, not a synonym or a description of it; don't invent jargon, and say what a named pattern means the first time. Artifact: the sentence under your hand. Done when the spare word is gone and the name is the real one.
2. Vary the rhythm: mix sentence lengths, split the sentence that carries two thoughts and keep the long sentence that carries one, have a view in explanation and keep reference dry, and be specific ("a column rename fails the build", not "schema changes can cause issues"). Artifact: the drafted prose. Done when the text is not a flat run of clipped sentences.
3. Pick the mode first (Diataxis), one document one mode, never mixed; split and link instead. Tutorial (learning by doing): say what the learner will build and make every step produce a visible result. How-to (steps to a goal): assume competence, action only, allow forks, name the guide by the task. Reference (facts for lookup): only describe, dry, complete and sure, mirroring the structure of the thing. Explanation (understanding and why): one bounded topic with context, decisions, history and alternatives, the only mode that allows opinion. Artifact: the mode named for the document. Done when one mode holds and other material is a link.
4. Write sentences to the reader (Google developer style): "you" in the present tense, say who does what, passive only when the actor is unknown or beside the point; instructions as commands, condition before the instruction and the common case first; no buzzwords, figurative language, "please", and never "simply", "easy" or "quickly" in a procedure; don't pre-announce or start consecutive sentences the same way; link with words that say where the link goes; headings carry the point in sentence case, one h1, no skipped levels; numbered lists for sequences, bullets for the rest, introduced with a complete sentence and kept parallel; code in code font, UI elements in bold, serial commas, drop "etc.". Artifact: the sentence and heading pass. Done when no instruction is narrated and nothing passive has a known actor.
5. Make statements load one at a time (STE rules): one instruction per sentence, one thought per sentence everywhere else; split instructions past about 20 words and other sentences past about 25; warning or condition before the step it guards; keep "the" and "a"; one meaning per word and one word per action; procedures as direct commands, never narration or passive; avoid "-ing" words where you can. Artifact: the list of sentences to split, with counts. Done when no sentence carries two statements and none runs past its limit.
6. Leave no sentence open to two readings (Global English): keep "only" and "not" next to what they change; break long noun strings; every "it", "they" and "this" points at one obvious thing, never at a whole clause; don't drop verbs or small structural words like "that"; repeat the article in a series when it prevents a misread, and say which parts "and" or "or" joins; periods, not semicolons or em dashes; no slashes and no "(s)"; parentheses hold a full grammatical unit; call each thing by one name everywhere; skip idioms, colloquialisms, Latin abbreviations and metaphors. Artifact: the disambiguation pass. Done when one read leaves nothing to backtrack through.
7. Voice and repo specifics: apply `zw-unslop` to every doc this skill touches, since it owns the slop-pattern catalog of AI vocabulary, filler, hedging and formatting tells. PR descriptions and commit messages are writing too and take every layer except Diataxis; a PR body is a briefing a reviewer reads in under a minute, so link logs, SHA lists and metric tables instead of pasting them. Product UI strings follow the product's own copy guidelines. Indent code snippets with tabs, write real paths, and make every count or tree claim true at the commit that lands it, with the command that regenerates it. Artifact: the PR body, commit message, or doc. Done when a reviewer could act from it and every number is true at the landing commit.

## Artifacts

None of its own. The real artifact is the text itself, in place or in the reply.

## Done

- The reader's job is named up front and answered by the last line.
- One document mode holds, and another mode's material is a link.
- Every sentence carries one statement, sits under its load limit, and reads one way.
- No word is invented where the codebase has a name.
- Every count, path, and tree claim is true at the commit that lands the text, with the command that regenerates it.

## Harness

- DSH: the standard applies in place. A step that needs these rules reads this file by sibling path `../zw-technical-writing/SKILL.md`, which is the route this workflow uses where a skill cannot be called, and a question about a rule that would change code goes through the native question tool.
- Claude Code: the same standard and the same sibling-path read, with AskUserQuestion where a rule change needs approval.
- Codex: read the same standard in place; use the question rule in `../zw/references/harness/codex.md` before applying a rule change that needs approval.
- agy: read the same standard in place; use the question rule in `../zw/references/harness/agy.md` before applying a rule change that needs approval.

## Provenance

- Upstream: `cursor/plugins` at commit `3f7f415`, path `pstack/skills/technical-writing`. Read through pstack-dsh 0.2.5, a third-party DSH port of cursor pstack whose README pins its skill text to this commit.
- Split back out of the merged `zw-write` on 2026-11-15. That skill is deleted in the same change, so the name is history here and no step points a reader at it.
- Changed in this port: followed upstream's condensed body, wrote each rule as a step with an artifact and a done test where upstream wrote plain rules, and kept the four Diataxis modes in one sentence each. Dropped the stable rule-id numbering and the worked example and review checklist upstream dropped; the slop skill is named `zw-unslop` here. "Diataxis" is spelled without its accent to keep the file ASCII.
