# kuqar design notes

These design notes explain why kuqar keeps its sha1 score report sorted, small and free of runtime dependencies.

Goals: sha1 score for checksums and digests, nothing else.

- Deterministic output: findings are sorted before printing.
- No network access and no dependencies.
- Hex digests may be upper or lower case for the same value, so the parser treats that case explicitly.
