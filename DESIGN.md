# papex design notes

These design notes explain why papex keeps its leading sort report sorted, small and free of runtime dependencies.

Covers leading sort for version strings. Out of scope: everything else.

- Reproducible output, ordered findings.
- Offline, no packages beyond the standard library.
- Pre-release versions sort before the release with the same core version, so this case is handled explicitly.
