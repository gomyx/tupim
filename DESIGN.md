# qajum design notes

These design notes explain why qajum keeps its defaults report report sorted, small and free of runtime dependencies.

Scope: defaults report for environment files, nothing else.

- Deterministic output: findings are sorted before printing.
- No network access and no dependencies.
- Variable expansion like ${VAR} is loader-specific, so the parser treats that case explicitly.
