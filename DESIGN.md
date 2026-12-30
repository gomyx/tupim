# zalic design notes

These design notes explain why zalic keeps its scale audit report sorted, small and free of runtime dependencies.

Covers scale audit for measured quantities. Out of scope: everything else.

- Reproducible output, ordered findings.
- Offline, no packages beyond the standard library.
- Fahrenheit-Celsius conversion has an offset, so ratios do not survive it, so this case is handled explicitly.
