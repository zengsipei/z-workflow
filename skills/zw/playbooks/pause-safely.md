# Pause safely

Recommended when the user asks for a stop. Explicit only: "keep going", "going to bed, keep going" and
"do not stop" are not this route.

1. Stop at a safe boundary: finish or back out of the atomic step, start nothing new, and cancel nested
   workers. Done when nothing is running and no step is half applied.
2. Take no irreversible action to reach the pause, and push nothing you did not already have out. Done
   when the only writes are the ones below.
3. Make the work durable: one `wip:` commit on the current branch so nothing is lost, with one line in
   its body when the tree is broken. Done when the tree is clean or its one remaining change is named.
4. Resolve the capability `pause-safely`, whose local rung is `zw-handoff`. Write the resume note off
   context: intent, what was in progress and what is verified, the current state, the next steps, the
   key paths and the gotchas. Point at an existing run log instead of copying it. Done when the note
   exists at a path the reply names.

Reply: where you are in the loop, what is on disk against what is still unwritten, the commits made and
whether the tree is clean, and the first action on resume. This is a pause, not a final report.
