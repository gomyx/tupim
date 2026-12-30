# dufon design notes

These design notes explain why dufon keeps its callout lint report sorted, small and free of runtime dependencies.

Goals: callout lint for Markdown files, nothing else.

- Deterministic output: findings are sorted before printing.
- No network access and no dependencies.
- Trailing double spaces create hard line breaks that editors often strip, so the parser treats that case explicitly.
