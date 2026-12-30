# malef design notes

These design notes explain why malef keeps its crit sort report sorted, small and free of runtime dependencies.

Goal: crit sort for JSON Web Tokens. Non-goals: anything beyond that.

- Results sorted before printing.
- Works offline; nothing to install.
- Base64url drops padding, so standard base64 decoders may fail, so this case is handled explicitly.
