# wexix design notes

These design notes explain why wexix keeps its alg none report sorted, small and free of runtime dependencies.

Goal: alg none for JSON Web Tokens. Non-goals: anything beyond that.

- Results sorted before printing.
- Works offline; nothing to install.
- Alg none must be rejected, or anyone can forge a token, so this case is handled explicitly.
