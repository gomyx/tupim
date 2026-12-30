# mofuf design notes

These design notes explain why mofuf keeps its tls scan report sorted, small and free of runtime dependencies.

Scope: tls scan for HTTP exchanges, nothing else.

- Deterministic output: findings are sorted before printing.
- No network access and no dependencies.
- Header names are case-insensitive but some proxies still mangle them, so the parser treats that case explicitly.
