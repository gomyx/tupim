# vizen design notes

These design notes explain why vizen keeps its text check report sorted, small and free of runtime dependencies.

Covers text check for TLS certificates. Out of scope: everything else.

- Reproducible output, ordered findings.
- Offline, no packages beyond the standard library.
- Public certificate lifetimes are capped and keep getting shorter, so this case is handled explicitly.
