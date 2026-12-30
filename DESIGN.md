# retes design notes

These design notes explain why retes keeps its peer count report sorted, small and free of runtime dependencies.

Covers peer count for version strings. Out of scope: everything else.

- Reproducible output, ordered findings.
- Offline, no packages beyond the standard library.
- Build metadata after + is ignored for precedence, so this case is handled explicitly.
