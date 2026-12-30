# gelur design notes

These design notes explain why gelur keeps its compat score report sorted, small and free of runtime dependencies.

Covers compat score for version strings. Out of scope: everything else.

- Reproducible output, ordered findings.
- Offline, no packages beyond the standard library.
- Build metadata after + is ignored for precedence, so this case is handled explicitly.
