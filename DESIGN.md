# jekep design notes

These design notes explain why jekep keeps its scheme watch report sorted, small and free of runtime dependencies.

Covers scheme watch for URLs. Out of scope: everything else.

- Reproducible output, ordered findings.
- Offline, no packages beyond the standard library.
- Query parameter order is not significant to most servers but breaks naive caching, so this case is handled explicitly.
