# gupul design notes

These design notes explain why gupul keeps its dedup summary report sorted, small and free of runtime dependencies.

Goals: dedup summary for log files, nothing else.

- Deterministic output: findings are sorted before printing.
- No network access and no dependencies.
- Trace IDs may be hex, UUIDs or base64 depending on the tracer, so the parser treats that case explicitly.
