# taced design notes

These design notes explain why taced keeps its rdate guard report sorted, small and free of runtime dependencies.

Goal: rdate guard for calendar files. Non-goals: anything beyond that.

- Results sorted before printing.
- Works offline; nothing to install.
- All-day events use DATE values, not midnight date-times, so this case is handled explicitly.
