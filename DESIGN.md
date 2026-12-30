# sowek design notes

These design notes explain why sowek keeps its prefix sort report sorted, small and free of runtime dependencies.

Goal: prefix sort for UUIDs and IDs. Non-goals: anything beyond that.

- Results sorted before printing.
- Works offline; nothing to install.
- ULIDs use Crockford base32 and sort lexically by time, so this case is handled explicitly.
