---
name: feature
description: Take a change in behaviour from requirement to reviewed commit. Use for any new or changed behaviour in this repo.
---

# Feature

1. **Spec.** Word the new or changed requirement and give it the next free id. Ask the owner the open
   questions now. Leave `docs/spec.md` alone until the plan is approved: the gate refuses an id that
   has no test.
2. **Plan.** Split the work into steps that each end green. For each step: files, requirement ids,
   the test that proves it. Show the plan and wait for the owner's approval. This is the only approval
   before the code is done.
3. **Build.** The first step writes the requirement to `docs/spec.md` together with its test. Give each step to the `implementer` agent, one at a time. Decisions it sends back are
   yours, not its own.
4. **Gate.** Run `pnpm check`, then `pnpm e2e` (Vite refuses two builds at once), and read the output.
5. **Review.** Write the diff, new files included, to `node_modules/.cache/review.diff`
   (`git add -N . && git diff HEAD`), and give that path to the `reviewer` agent. Check each finding
   against the code, fix the real ones, and go back to step 4.
6. **Looks.** If anything visible changed, run `/verify-ui`.
7. **Commit** locally with a conventional message. Report what changed, the gate output, and any
   finding you did not fix. Do not push.
