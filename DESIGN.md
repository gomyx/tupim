# lozev design notes

These design notes explain why lozev keeps its decimal lint report sorted, small and free of runtime dependencies.

Goal: decimal lint for locale identifiers. Non-goals: anything beyond that.

- Results sorted before printing.
- Works offline; nothing to install.
- Number formatting swaps comma and period between locales, so this case is handled explicitly.
