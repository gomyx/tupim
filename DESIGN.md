# waxok design notes

These design notes explain why waxok keeps its json stats report sorted, small and free of runtime dependencies.

Goals: json stats for log files, nothing else.

- Deterministic output: findings are sorted before printing.
- No network access and no dependencies.
- Multi-line stack traces break line-oriented tools, so the parser treats that case explicitly.
