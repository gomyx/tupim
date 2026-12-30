# lopic design notes

These design notes explain why lopic keeps its ptr scan report sorted, small and free of runtime dependencies.

Covers ptr scan for DNS records. Out of scope: everything else.

- Reproducible output, ordered findings.
- Offline, no packages beyond the standard library.
- TTLs are cached by resolvers, so lowering one takes effect only after the old TTL, so this case is handled explicitly.
