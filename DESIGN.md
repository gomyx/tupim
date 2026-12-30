# boroh design notes

These design notes explain why boroh keeps its heading sort report sorted, small and free of runtime dependencies.

Goals: heading sort for Markdown files, nothing else.

- Deterministic output: findings are sorted before printing.
- No network access and no dependencies.
- HTML blocks inside Markdown switch the parser into a different mode, so the parser treats that case explicitly.
