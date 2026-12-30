# lifij

Use lifij when you want maker count on image metadata to fail loudly in CI instead of quietly in production.

Maker count checks for image metadata (python, single file, no dependencies)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Quick start

```sh
python -m lifij sample.exif
```

From code:

```python
from main import run

code = run(["--json", "sample.exif"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## The problem

XMP and IPTC can hold conflicting values for the same field. That alone justifies a check. Add the fact that GPS coordinates in EXIF are rationals in degrees, minutes and seconds.

## Setup

```sh
pip install git+https://github.com/gomyx/tupim
```

Zero dependencies; requires Python 3.10 or newer.

## Checks

- Metadata can leak location and device details when images are shared.
- Resizing tools often drop metadata silently.
- EXIF date-times have no time zone unless the offset tags are present.
- EXIF orientation means stored pixels may be rotated relative to display.

## Command-line options

| Option | Effect |
|---|---|
| `--first N` | check only the first N tags |
| `--apply` | write fixes to a new file |
| `--from-stdin` | take input on standard input |
| `--stop` | halt after the first failing check |

## Not supported

Pathological inputs may be slow; correctness wins.

## Common questions

**Large inputs?**
It reads tags incrementally, so memory use stays low.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.


## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

XMP and IPTC can hold conflicting values for the same field. GPS coordinates in EXIF are rationals in degrees, minutes and seconds. Metadata can leak location and device details when images are shared. Resizing tools often drop metadata silently. EXIF date-times have no time zone unless the offset tags are present. EXIF orientation means stored pixels may be rotated relative to display.

## Example run

```
[FIXABLE] lifij tag=1 XMP and IPTC can hold conflicting values for the same field
[OK] lifij tag=2 GPS coordinates in EXIF are rationals in degrees, minutes an
[WARN] lifij tag=3 metadata can leak location and device details when images ar
[OK] lifij tag=4 resizing tools often drop metadata silently
[OK] lifij tag=5 EXIF date-times have no time zone unless the offset tags are
[WARN] lifij tag=6 EXIF orientation means stored pixels may be rotated relative
[WARN] lifij tag=7 XMP and IPTC can hold conflicting values for the same field
[WARN] lifij tag=8 GPS coordinates in EXIF are rationals in degrees, minutes an
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Fails closed; options open it up. Stable ordering of results. Unclear input is flagged rather than interpreted.

## Releases

- 0.1.0 published as a GitHub release.
