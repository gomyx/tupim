# zicum design notes

These design notes explain why zicum keeps its html sort report sorted, small and free of runtime dependencies.

Goals: html sort for Markdown files, nothing else.

- Deterministic output: findings are sorted before printing.
- No network access and no dependencies.
- Fenced code blocks can use backticks or tildes, and the fence length matters, so the parser treats that case explicitly.
