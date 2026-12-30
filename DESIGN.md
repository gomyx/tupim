# timoz design notes

These design notes explain why timoz keeps its drive fix report sorted, small and free of runtime dependencies.

Goal: drive fix for file paths. Non-goals: anything beyond that.

- Results sorted before printing.
- Works offline; nothing to install.
- Path length limits differ between systems and APIs, so this case is handled explicitly.
