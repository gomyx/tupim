# qerab

qerab validates image metadata for copyright fix and reports problems in a stable, sortable format.

Copyright fix checks for image metadata (python, single file, no dependencies)


## Quick start

```sh
python -m qerab sample.exif
```

From code:

```python
from main import run

code = run(["--json", "sample.exif"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Reference

EXIF orientation means stored pixels may be rotated relative to display. EXIF date-times have no time zone unless the offset tags are present. XMP and IPTC can hold conflicting values for the same field. Metadata can leak location and device details when images are shared. Resizing tools often drop metadata silently. GPS coordinates in EXIF are rationals in degrees, minutes and seconds.

## Example run

```
[OK] qerab tag=1 EXIF orientation means stored pixels may be rotated relative
[FIXABLE] qerab tag=2 EXIF date-times have no time zone unless the offset tags are
[WARN] qerab tag=3 XMP and IPTC can hold conflicting values for the same field
[WARN] qerab tag=4 metadata can leak location and device details when images ar
[WARN] qerab tag=5 resizing tools often drop metadata silently
[WARN] qerab tag=6 GPS coordinates in EXIF are rationals in degrees, minutes an
[OK] qerab tag=7 EXIF orientation means stored pixels may be rotated relative
[OK] qerab tag=8 EXIF date-times have no time zone unless the offset tags are
[WARN] qerab tag=9 XMP and IPTC can hold conflicting values for the same field
```
