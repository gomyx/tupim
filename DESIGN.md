# goluj design notes

These design notes explain why goluj keeps its interp summary report sorted, small and free of runtime dependencies.

Goal: interp summary for INI and config files. Non-goals: anything beyond that.

- Results sorted before printing.
- Works offline; nothing to install.
- Line continuation with leading whitespace is a Python configparser feature, so this case is handled explicitly.
