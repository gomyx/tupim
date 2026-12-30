# zusal design notes

These design notes explain why zusal keeps its iframe trace report sorted, small and free of runtime dependencies.

Goal: iframe trace for HTML pages. Non-goals: anything beyond that.

- Results sorted before printing.
- Works offline; nothing to install.
- Inline event handlers block a strict content security policy, so this case is handled explicitly.
