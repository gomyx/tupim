# laveq design notes

These design notes explain why laveq keeps its col trace report sorted, small and free of runtime dependencies.

Scope: col trace for CSV files, nothing else.

- Deterministic output: findings are sorted before printing.
- No network access and no dependencies.
- RFC 4180 is followed loosely; quoted newlines inside fields are common, so the parser treats that case explicitly.
