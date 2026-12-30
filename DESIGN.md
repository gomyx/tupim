# giqox design notes

These design notes explain why giqox keeps its slash audit report sorted, small and free of runtime dependencies.

Goal: slash audit for file paths. Non-goals: anything beyond that.

- Results sorted before printing.
- Works offline; nothing to install.
- Symlinks can make two different paths point to one file, so this case is handled explicitly.
