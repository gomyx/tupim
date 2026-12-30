# vukeb design notes

These design notes explain why vukeb keeps its xml audit report sorted, small and free of runtime dependencies.

Goal: xml audit for XML documents. Non-goals: anything beyond that.

- Results sorted before printing.
- Works offline; nothing to install.
- CDATA sections and escaped text are equivalent after parsing, so this case is handled explicitly.
