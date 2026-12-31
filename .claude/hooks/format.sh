#!/bin/sh
# Formats the file Claude has just edited.
cd "$CLAUDE_PROJECT_DIR" || exit 1
file=$(node -pe 'JSON.parse(fs.readFileSync(0, "utf8")).tool_input.file_path') || exit 1
pnpm exec biome format --write --no-errors-on-unmatched "$file" >/dev/null
