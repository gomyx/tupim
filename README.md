# femad

femad validates image metadata for xmp report and reports problems in a stable, sortable format.

Xmp report checks for image metadata (python, single file, no dependencies)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Quick start

```sh
python -m femad sample.exif
```

From code:

```python
from main import run

code = run(["--stop", "sample.exif"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## The problem

What goes wrong in practice: resizing tools often drop metadata silently; and separately, XMP and IPTC can hold conflicting values for the same field.

## Setup

```sh
pip install git+https://github.com/gomyx/tupim
```

Zero dependencies; requires Python 3.10 or newer.

## Checks

- EXIF date-times have no time zone unless the offset tags are present.
- Metadata can leak location and device details when images are shared.
- EXIF orientation means stored pixels may be rotated relative to display.
- GPS coordinates in EXIF are rationals in degrees, minutes and seconds.

## Command-line options

| Option | Effect |
|---|---|
| `--stop` | halt after the first failing check |
| `--from-stdin` | take input on standard input |
| `--no-output` | only the exit status matters |

## Not supported

No automatic repair of broken tags; they are listed instead.

## Common questions

**Does it touch the original image metadata?**
Never. Fixes, if requested, go to a new file.

**Large inputs?**
It reads tags incrementally, so memory use stays low.

**Same input, same output?**
Yes, byte for byte.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.


## Reporting issues

Open an issue with the smallest tag that shows the problem.

## Reference

Resizing tools often drop metadata silently. XMP and IPTC can hold conflicting values for the same field. EXIF date-times have no time zone unless the offset tags are present. Metadata can leak location and device details when images are shared. EXIF orientation means stored pixels may be rotated relative to display. GPS coordinates in EXIF are rationals in degrees, minutes and seconds.

## Example run

```
[WARN] femad tag=1 resizing tools often drop metadata silently
[WARN] femad tag=2 XMP and IPTC can hold conflicting values for the same field
[OK] femad tag=3 EXIF date-times have no time zone unless the offset tags are
[OK] femad tag=4 metadata can leak location and device details when images ar
[WARN] femad tag=5 EXIF orientation means stored pixels may be rotated relative
[WARN] femad tag=6 GPS coordinates in EXIF are rationals in degrees, minutes an
[FIXABLE] femad tag=7 resizing tools often drop metadata silently
[WARN] femad tag=8 XMP and IPTC can hold conflicting values for the same field
[WARN] femad tag=9 EXIF date-times have no time zone unless the offset tags are
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Fails closed; options open it up. Everything is a command-line option. Stable ordering of results.

## Releases

- 0.1.0 published as a GitHub release.
