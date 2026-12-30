# dirab design notes

These design notes explain why dirab keeps its cidr sort report sorted, small and free of runtime dependencies.

Goals: cidr sort for network identifiers, nothing else.

- Deterministic output: findings are sorted before printing.
- No network access and no dependencies.
- Leading zeros in dotted IPv4 are octal to some libraries, so the parser treats that case explicitly.
