# xepoh design notes

These design notes explain why xepoh keeps its route scan report sorted, small and free of runtime dependencies.

Covers route scan for geographic coordinates. Out of scope: everything else.

- Reproducible output, ordered findings.
- Offline, no packages beyond the standard library.
- Polygons that cross the antimeridian need special handling, so this case is handled explicitly.
