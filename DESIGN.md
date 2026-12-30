# mecoj design notes

These design notes explain why mecoj keeps its toml sort report sorted, small and free of runtime dependencies.

Goals: toml sort for environment files, nothing else.

- Deterministic output: findings are sorted before printing.
- No network access and no dependencies.
- Duplicate keys silently override earlier ones, so the parser treats that case explicitly.
