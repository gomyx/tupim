# bovun design notes

These design notes explain why bovun keeps its pragma summary report sorted, small and free of runtime dependencies.

Goals: pragma summary for SQL statements, nothing else.

- Deterministic output: findings are sorted before printing.
- No network access and no dependencies.
- A trailing semicolon is optional in some clients and required in others, so the parser treats that case explicitly.
