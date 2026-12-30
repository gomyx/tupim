# fojob design notes

These design notes explain why fojob keeps its quiet summary report sorted, small and free of runtime dependencies.

Scope: quiet summary for cron schedules, nothing else.

- Deterministic output: findings are sorted before printing.
- No network access and no dependencies.
- Time zones must be explicit or the host clock decides, so the parser treats that case explicitly.
