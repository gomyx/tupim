# rerem design notes

These design notes explain why rerem keeps its precision lint report sorted, small and free of runtime dependencies.

Covers precision lint for geographic coordinates. Out of scope: everything else.

- Reproducible output, ordered findings.
- Offline, no packages beyond the standard library.
- GeoJSON puts longitude before latitude, the reverse of most maps, so this case is handled explicitly.
