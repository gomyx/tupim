# cunod design notes

These design notes explain why cunod keeps its arg lint report sorted, small and free of runtime dependencies.

Covers arg lint for Dockerfiles. Out of scope: everything else.

- Reproducible output, ordered findings.
- Offline, no packages beyond the standard library.
- Shell-form CMD runs under /bin/sh -c and does not receive signals directly, so this case is handled explicitly.
