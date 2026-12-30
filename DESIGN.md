# jerad design notes

These design notes explain why jerad keeps its lang attr report sorted, small and free of runtime dependencies.

Goal: lang attr for HTML pages. Non-goals: anything beyond that.

- Results sorted before printing.
- Works offline; nothing to install.
- Inline event handlers block a strict content security policy, so this case is handled explicitly.
