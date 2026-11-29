# Worktree cleanup

Recommended when disk is short and finished or dormant trees are the reason. This is the one route that
deletes state no code review will catch, so its gates are the review.

1. Resolve the capability `worktree-cleanup` against `../references/capabilities.md`. Installed: read
   that file at the path it resolved to and follow it as written, its audit script included. Missing:
   follow steps 2 to 6 here and say the upstream shape did not run. Done when the layer that won is
   named.
2. Record free space, then list the trees from git itself rather than from hand-typed paths, and classify
   each by size, age, merge state, uncommitted work and the newest session that touched it. Done when
   every tree has a class.
3. Treat the classification as advice, not permission. A pinned or active session is the authoritative
   signal, so cross-check every candidate against it. Done when each candidate is cross-checked.
4. Pause on irreversible loss: a tree with tracked uncommitted edits shows its diff and gets a decision
   first, because a clean tree is recoverable from its branch and uncommitted work is not. Untracked
   scratch is droppable, with the files named. Done when nothing with uncommitted work was removed
   without a decision.
5. Prune only the confirmed set, then re-list and record free space again. Branch refs survive, so no
   commit is lost by removing a tree. Done when the before and after numbers exist.
6. Name the caches and simulator images that would be reclaimed next, and clear only the ones the user
   has not asked to keep. Done when each is either cleared or named as kept.

Reply: free space before and after with the difference, the trees pruned, one line per tree held back
saying why, and every skipped step with its reason.
