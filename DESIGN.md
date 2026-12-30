# vobez design notes

These design notes explain why vobez keeps its aria summary report sorted, small and free of runtime dependencies.

Goal: aria summary for HTML pages. Non-goals: anything beyond that.

- Results sorted before printing.
- Works offline; nothing to install.
- A canonical link only helps when it points to a reachable page, so this case is handled explicitly.
