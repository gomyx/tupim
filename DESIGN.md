# cazew design notes

These design notes explain why cazew keeps its doc watch report sorted, small and free of runtime dependencies.

Covers doc watch for YAML documents. Out of scope: everything else.

- Reproducible output, ordered findings.
- Offline, no packages beyond the standard library.
- Tabs are not allowed for indentation, only spaces, so this case is handled explicitly.
