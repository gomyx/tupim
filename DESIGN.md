# wipid design notes

These design notes explain why wipid keeps its cents stats report sorted, small and free of runtime dependencies.

Goal: cents stats for monetary amounts. Non-goals: anything beyond that.

- Results sorted before printing.
- Works offline; nothing to install.
- Splitting an amount three ways must place the leftover cent somewhere, so this case is handled explicitly.
