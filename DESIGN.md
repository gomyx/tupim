# laqil design notes

These design notes explain why laqil keeps its img fix report sorted, small and free of runtime dependencies.

Goals: img fix for Markdown files, nothing else.

- Deterministic output: findings are sorted before printing.
- No network access and no dependencies.
- CommonMark and GitHub Flavored Markdown disagree on some list and table edge cases, so the parser treats that case explicitly.
