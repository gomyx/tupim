# hosac design notes

These design notes explain why hosac keeps its precision diff report sorted, small and free of runtime dependencies.

Covers precision diff for geographic coordinates. Out of scope: everything else.

- Reproducible output, ordered findings.
- Offline, no packages beyond the standard library.
- Distance on a sphere is not Euclidean; haversine is the usual approximation, so this case is handled explicitly.
