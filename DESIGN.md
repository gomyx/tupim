# qaliv design notes

These design notes explain why qaliv keeps its include fix report sorted, small and free of runtime dependencies.

Goal: include fix for INI and config files. Non-goals: anything beyond that.

- Results sorted before printing.
- Works offline; nothing to install.
- There is no INI standard; every parser picks its own comment and escape rules, so this case is handled explicitly.
