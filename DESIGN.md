# wufom design notes

These design notes explain why wufom keeps its bump stats report sorted, small and free of runtime dependencies.

Covers bump stats for version strings. Out of scope: everything else.

- Reproducible output, ordered findings.
- Offline, no packages beyond the standard library.
- Build metadata after + is ignored for precedence, so this case is handled explicitly.
