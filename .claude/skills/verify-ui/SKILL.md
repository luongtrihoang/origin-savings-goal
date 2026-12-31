---
name: verify-ui
description: Compare the built screen with the mockup on desktop and mobile. Use after any visual change in this repo.
---

# Verify UI

1. Run `pnpm shots`. It writes `artifacts/desktop.png`, `artifacts/mobile.png` and the `-confirmed`
   version of each.
2. Open each picture next to the mockup in `docs/mockup/`. Compare position and size, font and weight, colour, borders
   and shadow. Measure when in doubt.
3. Fix differences in `_tokens.scss` or `_typography.scss` first, then in the component.
4. Show the owner the pictures and list every difference that is left. The owner decides when the
   look is final.
