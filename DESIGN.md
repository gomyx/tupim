# sudol design notes

These design notes explain why sudol keeps its alloc count report sorted, small and free of runtime dependencies.

Goal: alloc count for monetary amounts. Non-goals: anything beyond that.

- Results sorted before printing.
- Works offline; nothing to install.
- Floating-point arithmetic cannot represent most decimal cents exactly, so this case is handled explicitly.
