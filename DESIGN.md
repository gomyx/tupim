# suvev design notes

These design notes explain why suvev keeps its utf16 stats report sorted, small and free of runtime dependencies.

Scope: utf16 stats for JSON documents, nothing else.

- Deterministic output: findings are sorted before printing.
- No network access and no dependencies.
- Key order is not significant, so canonical output needs an explicit sort, so the parser treats that case explicitly.
