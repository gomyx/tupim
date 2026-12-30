# tidec design notes

These design notes explain why tidec keeps its ics fix report sorted, small and free of runtime dependencies.

Goal: ics fix for calendar files. Non-goals: anything beyond that.

- Results sorted before printing.
- Works offline; nothing to install.
- All-day events use DATE values, not midnight date-times, so this case is handled explicitly.
