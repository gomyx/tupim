# qihez design notes

These design notes explain why qihez keeps its case score report sorted, small and free of runtime dependencies.

Goal: case score for INI and config files. Non-goals: anything beyond that.

- Results sorted before printing.
- Works offline; nothing to install.
- Keys outside any section are accepted by some parsers and rejected by others, so this case is handled explicitly.
