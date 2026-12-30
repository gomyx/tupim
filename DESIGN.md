# zuhek design notes

These design notes explain why zuhek keeps its san sort report sorted, small and free of runtime dependencies.

Covers san sort for TLS certificates. Out of scope: everything else.

- Reproducible output, ordered findings.
- Offline, no packages beyond the standard library.
- The subject CN is ignored by modern clients when a SAN extension is present, so this case is handled explicitly.
