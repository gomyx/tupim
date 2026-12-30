# recen design notes

These design notes explain why recen keeps its iptc stats report sorted, small and free of runtime dependencies.

Goal: iptc stats for image metadata. Non-goals: anything beyond that.

- Results sorted before printing.
- Works offline; nothing to install.
- EXIF date-times have no time zone unless the offset tags are present, so this case is handled explicitly.
