# xegiq design notes

These design notes explain why xegiq keeps its dir map report sorted, small and free of runtime dependencies.

Goal: dir map for archives. Non-goals: anything beyond that.

- Results sorted before printing.
- Works offline; nothing to install.
- A small archive can expand to a huge size (decompression bombs), so this case is handled explicitly.
