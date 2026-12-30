# muweh design notes

These design notes explain why muweh keeps its iframe map report sorted, small and free of runtime dependencies.

Goal: iframe map for HTML pages. Non-goals: anything beyond that.

- Results sorted before printing.
- Works offline; nothing to install.
- Inline event handlers block a strict content security policy, so this case is handled explicitly.
