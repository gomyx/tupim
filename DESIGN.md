# vuxod design notes

These design notes explain why vuxod keeps its address lint report sorted, small and free of runtime dependencies.

Covers address lint for email addresses and headers. Out of scope: everything else.

- Reproducible output, ordered findings.
- Offline, no packages beyond the standard library.
- A valid syntax says nothing about whether the mailbox exists, so this case is handled explicitly.
