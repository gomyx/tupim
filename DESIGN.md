# vuqef design notes

These design notes explain why vuqef keeps its perm count report sorted, small and free of runtime dependencies.

Goal: perm count for archives. Non-goals: anything beyond that.

- Results sorted before printing.
- Works offline; nothing to install.
- The central directory at the end of a zip is the authoritative index, so this case is handled explicitly.
