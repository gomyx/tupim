# mebag

mebag validates image metadata for orient score and reports problems in a stable, sortable format.

Orient score checks for image metadata (python, single file, no dependencies)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## The problem

Edge cases drive this project. Example one: GPS coordinates in EXIF are rationals in degrees, minutes and seconds. Example two: EXIF orientation means stored pixels may be rotated relative to display.

## Quick start

```sh
python -m mebag sample.exif
```

From code:

```python
from main import run

code = run(["--json", "sample.exif"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Checks

- XMP and IPTC can hold conflicting values for the same field.
- EXIF date-times have no time zone unless the offset tags are present.
- Resizing tools often drop metadata silently.

## Setup

```sh
pip install git+https://github.com/gomyx/tupim
```

Zero dependencies; requires Python 3.10 or newer.

## Command-line options

| Option | Effect |
|---|---|
| `--apply` | write fixes to a new file |
| `--first N` | check only the first N tags |
| `--from-stdin` | take input on standard input |
| `--json` | emit a JSON array of findings |
| `--stop` | halt after the first failing check |

## Not supported

Regional variants are recognised but not normalised.

## Reporting issues

Open an issue with the smallest tag that shows the problem.

## Reference

GPS coordinates in EXIF are rationals in degrees, minutes and seconds. EXIF orientation means stored pixels may be rotated relative to display. XMP and IPTC can hold conflicting values for the same field. EXIF date-times have no time zone unless the offset tags are present. Resizing tools often drop metadata silently. Metadata can leak location and device details when images are shared.

## Example run

```
[OK] mebag tag=1 GPS coordinates in EXIF are rationals in degrees, minutes an
[FIXABLE] mebag tag=2 EXIF orientation means stored pixels may be rotated relative
[WARN] mebag tag=3 XMP and IPTC can hold conflicting values for the same field
[WARN] mebag tag=4 EXIF date-times have no time zone unless the offset tags are
[OK] mebag tag=5 resizing tools often drop metadata silently
[OK] mebag tag=6 metadata can leak location and device details when images ar
[FIXABLE] mebag tag=7 GPS coordinates in EXIF are rationals in degrees, minutes an
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Stable ordering of results. Fails closed; options open it up. Unclear input is flagged rather than interpreted.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

mebag only handles orient score for image metadata. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
