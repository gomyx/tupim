# qasat design notes

These design notes explain why qasat keeps its nfd fix report sorted, small and free of runtime dependencies.

Goal: nfd fix for file paths. Non-goals: anything beyond that.

- Results sorted before printing.
- Works offline; nothing to install.
- Path length limits differ between systems and APIs, so this case is handled explicitly.
