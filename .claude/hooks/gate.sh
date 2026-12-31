#!/bin/sh
# Sends Claude back once when `pnpm check` or `pnpm e2e` is red; if it is still red after that, tells the owner.
# A tree that already passed is not checked again. Without git there is no cache, only the check.
cd "$CLAUDE_PROJECT_DIR" || exit 1
input=$(cat)
cache="$PWD/node_modules/.cache/gate"
mkdir -p "$cache"

tree=$(GIT_INDEX_FILE="$cache/index" sh -c 'git add -A && git write-tree' 2>/dev/null)
[ -n "$tree" ] && [ "$(cat "$cache/green" 2>/dev/null)" = "$tree" ] && exit 0

if output=$( (pnpm check && pnpm e2e) 2>&1); then
  echo "$tree" >"$cache/green"
  exit 0
fi

# Second stop in a row: let go instead of looping, but tell the owner.
if echo "$input" | grep -Eq '"stop_hook_active": *true'; then
  echo '{"systemMessage": "The gate is still red: run pnpm check and pnpm e2e."}'
  exit 0
fi

echo "The gate (pnpm check, pnpm e2e) is red. Fix it before finishing." >&2
echo "$output" | tail -60 >&2
exit 2
