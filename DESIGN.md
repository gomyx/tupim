# ratil design notes

These design notes explain why ratil keeps its iso watch report sorted, small and free of runtime dependencies.

Covers iso watch for dates and durations. Out of scope: everything else.

- Reproducible output, ordered findings.
- Offline, no packages beyond the standard library.
- ISO 8601 allows week dates and ordinal dates as well as calendar dates, so this case is handled explicitly.
