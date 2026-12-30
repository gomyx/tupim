# rapeb design notes

These design notes explain why rapeb keeps its copy scan report sorted, small and free of runtime dependencies.

Covers copy scan for Dockerfiles. Out of scope: everything else.

- Reproducible output, ordered findings.
- Offline, no packages beyond the standard library.
- Build arguments declared before FROM are only visible to FROM lines, so this case is handled explicitly.
