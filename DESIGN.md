# poqem design notes

These design notes explain why poqem keeps its latency audit report sorted, small and free of runtime dependencies.

Goals: latency audit for log files, nothing else.

- Deterministic output: findings are sorted before printing.
- No network access and no dependencies.
- Time zones are often implied rather than written, so the parser treats that case explicitly.
