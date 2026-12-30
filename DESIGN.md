# wuzuh design notes

These design notes explain why wuzuh keeps its pin sort report sorted, small and free of runtime dependencies.

Covers pin sort for Dockerfiles. Out of scope: everything else.

- Reproducible output, ordered findings.
- Offline, no packages beyond the standard library.
- Shell-form CMD runs under /bin/sh -c and does not receive signals directly, so this case is handled explicitly.
