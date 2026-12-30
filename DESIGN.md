# jagil design notes

These design notes explain why jagil keeps its vacuum map report sorted, small and free of runtime dependencies.

Goals: vacuum map for SQL statements, nothing else.

- Deterministic output: findings are sorted before printing.
- No network access and no dependencies.
- String literals may contain semicolons, so the parser treats that case explicitly.
