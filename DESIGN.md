# hinot design notes

These design notes explain why hinot keeps its c14n sort report sorted, small and free of runtime dependencies.

Goal: c14n sort for XML documents. Non-goals: anything beyond that.

- Results sorted before printing.
- Works offline; nothing to install.
- Whitespace between elements may or may not be significant, so this case is handled explicitly.
