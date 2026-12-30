# jijog design notes

These design notes explain why jijog keeps its base lint report sorted, small and free of runtime dependencies.

Covers base lint for URLs. Out of scope: everything else.

- Reproducible output, ordered findings.
- Offline, no packages beyond the standard library.
- A path of /a/../b normalizes to /b, which some proxies skip, so this case is handled explicitly.
