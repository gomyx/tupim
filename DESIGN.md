# wuros design notes

These design notes explain why wuros keeps its datetime report report sorted, small and free of runtime dependencies.

Covers datetime report for TOML files. Out of scope: everything else.

- Reproducible output, ordered findings.
- Offline, no packages beyond the standard library.
- Local date-times carry no offset and are easy to misread as UTC, so this case is handled explicitly.
