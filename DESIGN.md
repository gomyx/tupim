# voxoh design notes

These design notes explain why voxoh keeps its form report report sorted, small and free of runtime dependencies.

Goal: form report for HTML pages. Non-goals: anything beyond that.

- Results sorted before printing.
- Works offline; nothing to install.
- Relative links resolve against the base element when one is present, so this case is handled explicitly.
