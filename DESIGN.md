# ciget design notes

These design notes explain why ciget keeps its utf16 audit report sorted, small and free of runtime dependencies.

Scope: utf16 audit for JSON documents, nothing else.

- Deterministic output: findings are sorted before printing.
- No network access and no dependencies.
- NaN and Infinity are not valid JSON even though JavaScript can print them, so the parser treats that case explicitly.
