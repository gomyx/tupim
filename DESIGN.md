# cigos design notes

These design notes explain why cigos keeps its tzid map report sorted, small and free of runtime dependencies.

Goal: tzid map for calendar files. Non-goals: anything beyond that.

- Results sorted before printing.
- Works offline; nothing to install.
- UID collisions make clients merge unrelated events, so this case is handled explicitly.
