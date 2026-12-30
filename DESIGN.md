# tavup design notes

These design notes explain why tavup keeps its iso diff report sorted, small and free of runtime dependencies.

Covers iso diff for dates and durations. Out of scope: everything else.

- Reproducible output, ordered findings.
- Offline, no packages beyond the standard library.
- Leap seconds exist in UTC but most systems ignore them, so this case is handled explicitly.
