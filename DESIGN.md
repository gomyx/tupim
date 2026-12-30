# lewip design notes

These design notes explain why lewip keeps its skew fix report sorted, small and free of runtime dependencies.

Goals: skew fix for cron schedules, nothing else.

- Deterministic output: findings are sorted before printing.
- No network access and no dependencies.
- Time zones must be explicit or the host clock decides, so the parser treats that case explicitly.
