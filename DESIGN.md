# goxiw design notes

These design notes explain why goxiw keeps its trim scan report sorted, small and free of runtime dependencies.

Goals: trim scan for text strings, nothing else.

- Deterministic output: findings are sorted before printing.
- No network access and no dependencies.
- Grapheme clusters, not code points, are what users see as characters, so the parser treats that case explicitly.
