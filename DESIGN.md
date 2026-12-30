# ruvav design notes

These design notes explain why ruvav keeps its cmyk lint report sorted, small and free of runtime dependencies.

Goals: cmyk lint for Markdown files, nothing else.

- Deterministic output: findings are sorted before printing.
- No network access and no dependencies.
- Heading anchors differ between renderers when titles contain punctuation or emoji, so the parser treats that case explicitly.
