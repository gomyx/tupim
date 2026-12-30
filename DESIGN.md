# fubos design notes

These design notes explain why fubos keeps its diff sort report sorted, small and free of runtime dependencies.

Goals: diff sort for JSON documents, nothing else.

- Deterministic output: findings are sorted before printing.
- No network access and no dependencies.
- Deeply nested arrays can exhaust a recursive parser's stack, so the parser treats that case explicitly.
