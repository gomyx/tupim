# vufes design notes

These design notes explain why vufes keeps its punycode summary report sorted, small and free of runtime dependencies.

Covers punycode summary for URLs. Out of scope: everything else.

- Reproducible output, ordered findings.
- Offline, no packages beyond the standard library.
- Default ports (80, 443) are usually dropped in canonical form, so this case is handled explicitly.
