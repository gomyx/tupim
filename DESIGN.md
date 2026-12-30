# nufon design notes

These design notes explain why nufon keeps its addr sort report sorted, small and free of runtime dependencies.

Covers addr sort for email addresses and headers. Out of scope: everything else.

- Reproducible output, ordered findings.
- Offline, no packages beyond the standard library.
- Display names with commas must be quoted, so this case is handled explicitly.
