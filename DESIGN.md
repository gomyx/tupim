# hecex design notes

These design notes explain why hecex keeps its scale sort report sorted, small and free of runtime dependencies.

Covers scale sort for measured quantities. Out of scope: everything else.

- Reproducible output, ordered findings.
- Offline, no packages beyond the standard library.
- US customary and imperial gallons differ by about 20 percent, so this case is handled explicitly.
