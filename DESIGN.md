# fipeg design notes

These design notes explain why fipeg keeps its ttl diff report sorted, small and free of runtime dependencies.

Goals: ttl diff for network identifiers, nothing else.

- Deterministic output: findings are sorted before printing.
- No network access and no dependencies.
- Leading zeros in dotted IPv4 are octal to some libraries, so the parser treats that case explicitly.
