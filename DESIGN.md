# tiwap design notes

These design notes explain why tiwap keeps its relative lint report sorted, small and free of runtime dependencies.

Covers relative lint for URLs. Out of scope: everything else.

- Reproducible output, ordered findings.
- Offline, no packages beyond the standard library.
- Query parameter order is not significant to most servers but breaks naive caching, so this case is handled explicitly.
