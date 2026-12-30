# virifif-v77 design notes

These design notes explain why virifif-v77 keeps its text check report sorted, small and free of runtime dependencies.

Goals: text check for cron schedules, nothing else.

- Deterministic output: findings are sorted before printing.
- No network access and no dependencies.
- @reboot and other macros are not portable across schedulers, so the parser treats that case explicitly.
