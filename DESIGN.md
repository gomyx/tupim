# mepow design notes

These design notes explain why mepow keeps its kid stats report sorted, small and free of runtime dependencies.

Goal: kid stats for JSON Web Tokens. Non-goals: anything beyond that.

- Results sorted before printing.
- Works offline; nothing to install.
- Exp, nbf and iat are seconds since the epoch, not milliseconds, so this case is handled explicitly.
