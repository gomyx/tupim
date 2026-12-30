# nusoz design notes

These design notes explain why nusoz keeps its meta charset report sorted, small and free of runtime dependencies.

Goal: meta charset for archives. Non-goals: anything beyond that.

- Results sorted before printing.
- Works offline; nothing to install.
- Timestamps in zip have two-second resolution and no time zone, so this case is handled explicitly.
