# takiq

takiq validates image metadata for privacy count and reports problems in a stable, sortable format.

Privacy count checks for image metadata (python, single file, no dependencies)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Setup

```sh
pip install git+https://github.com/gomyx/tupim
```

Zero dependencies; requires Python 3.10 or newer.

## Quick start

```sh
python -m takiq sample.exif
```

From code:

```python
from main import run

code = run(["--apply", "sample.exif"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--stop` | halt after the first failing check |
| `--json` | emit a JSON array of findings |
| `--apply` | write fixes to a new file |

## The problem

GPS coordinates in EXIF are rationals in degrees, minutes and seconds. That alone justifies a check. Add the fact that XMP and IPTC can hold conflicting values for the same field.

## Checks

- Resizing tools often drop metadata silently.
- EXIF orientation means stored pixels may be rotated relative to display.
- Metadata can leak location and device details when images are shared.
- EXIF date-times have no time zone unless the offset tags are present.

## Common questions

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**Same input, same output?**
Yes, byte for byte.


## Reporting issues

Open an issue with the smallest tag that shows the problem.

## Reference

GPS coordinates in EXIF are rationals in degrees, minutes and seconds. XMP and IPTC can hold conflicting values for the same field. Resizing tools often drop metadata silently. EXIF orientation means stored pixels may be rotated relative to display. Metadata can leak location and device details when images are shared. EXIF date-times have no time zone unless the offset tags are present.

## Example run

```
[FIXABLE] takiq tag=1 GPS coordinates in EXIF are rationals in degrees, minutes an
[WARN] takiq tag=2 XMP and IPTC can hold conflicting values for the same field
[FIXABLE] takiq tag=3 resizing tools often drop metadata silently
[FIXABLE] takiq tag=4 EXIF orientation means stored pixels may be rotated relative
[OK] takiq tag=5 metadata can leak location and device details when images ar
[OK] takiq tag=6 EXIF date-times have no time zone unless the offset tags are
[FIXABLE] takiq tag=7 GPS coordinates in EXIF are rationals in degrees, minutes an
[OK] takiq tag=8 XMP and IPTC can hold conflicting values for the same field
[OK] takiq tag=9 resizing tools often drop metadata silently
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Stable ordering of results. Unclear input is flagged rather than interpreted. Fails closed; options open it up.

## Releases

- 0.1.0 published as a GitHub release.
