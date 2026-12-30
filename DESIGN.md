# gugah design notes

These design notes explain why gugah keeps its drive guard report sorted, small and free of runtime dependencies.

Goal: drive guard for file paths. Non-goals: anything beyond that.

- Results sorted before printing.
- Works offline; nothing to install.
- Unicode file names may be stored in NFC or NFD depending on the OS, so this case is handled explicitly.
