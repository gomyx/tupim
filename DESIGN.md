# fofux design notes

These design notes explain why fofux keeps its dotted guard report sorted, small and free of runtime dependencies.

Covers dotted guard for TOML files. Out of scope: everything else.

- Reproducible output, ordered findings.
- Offline, no packages beyond the standard library.
- Local date-times carry no offset and are easy to misread as UTC, so this case is handled explicitly.
