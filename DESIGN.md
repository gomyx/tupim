# qixel design notes

These design notes explain why qixel keeps its accept report report sorted, small and free of runtime dependencies.

Goal: accept report for media types. Non-goals: anything beyond that.

- Results sorted before printing.
- Works offline; nothing to install.
- Application/octet-stream is the safe default for unknown binary data, so this case is handled explicitly.
