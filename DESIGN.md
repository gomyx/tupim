# mupoh design notes

These design notes explain why mupoh keeps its compat sort report sorted, small and free of runtime dependencies.

Covers compat sort for version strings. Out of scope: everything else.

- Reproducible output, ordered findings.
- Offline, no packages beyond the standard library.
- Build metadata after + is ignored for precedence, so this case is handled explicitly.
