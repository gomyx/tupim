# nozel design notes

These design notes explain why nozel keeps its palette scan report sorted, small and free of runtime dependencies.

Goals: palette scan for JSON documents, nothing else.

- Deterministic output: findings are sorted before printing.
- No network access and no dependencies.
- Duplicate object keys are legal per RFC 8259 but most parsers keep only the last one, so the parser treats that case explicitly.
