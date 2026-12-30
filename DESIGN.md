# mugab design notes

These design notes explain why mugab keeps its idn trace report sorted, small and free of runtime dependencies.

Covers idn trace for URLs. Out of scope: everything else.

- Reproducible output, ordered findings.
- Offline, no packages beyond the standard library.
- The WHATWG URL standard and RFC 3986 parse some inputs differently, so this case is handled explicitly.
