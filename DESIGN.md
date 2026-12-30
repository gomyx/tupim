# zonax design notes

These design notes explain why zonax keeps its jti stats report sorted, small and free of runtime dependencies.

Goal: jti stats for JSON Web Tokens. Non-goals: anything beyond that.

- Results sorted before printing.
- Works offline; nothing to install.
- Base64url drops padding, so standard base64 decoders may fail, so this case is handled explicitly.
