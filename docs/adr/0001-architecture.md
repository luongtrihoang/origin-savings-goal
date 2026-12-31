# 1. Three layers, one direction

**Decision.** `app` → `features` → `shared`, checked by the linter. Inside a feature, `domain` holds
the calculation, a hook holds the state, components render.

**Why.** The business rule can be read and tested without React. Shared components can be reused by
the next goal screen because they know nothing about savings. The clock is read once, in `main.tsx`,
and passed down, so no test depends on today's date.

**Cost.** More files than a single component would need. No state library, router, context or form
library: two fields and derived values do not need them.
