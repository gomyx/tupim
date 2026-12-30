# felab design notes

These design notes explain why felab keeps its table headers report sorted, small and free of runtime dependencies.

Covers table headers for TOML files. Out of scope: everything else.

- Reproducible output, ordered findings.
- Offline, no packages beyond the standard library.
- A table cannot be defined twice, even with the same keys, so this case is handled explicitly.
