# zixoq design notes

These design notes explain why zixoq keeps its path score report sorted, small and free of runtime dependencies.

Covers path score for URLs. Out of scope: everything else.

- Reproducible output, ordered findings.
- Offline, no packages beyond the standard library.
- Default ports (80, 443) are usually dropped in canonical form, so this case is handled explicitly.
