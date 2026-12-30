# rohuf design notes

These design notes explain why rohuf keeps its xpath stats report sorted, small and free of runtime dependencies.

Goal: xpath stats for XML documents. Non-goals: anything beyond that.

- Results sorted before printing.
- Works offline; nothing to install.
- An XML declaration's encoding must match the actual bytes, so this case is handled explicitly.
