# talet

Use talet when you want xmp sort on image metadata to fail loudly in CI instead of quietly in production.

Xmp sort checks for image metadata (python, single file, no dependencies)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## The problem

Edge cases drive this project. Example one: GPS coordinates in EXIF are rationals in degrees, minutes and seconds. Example two: resizing tools often drop metadata silently.

## Quick start

```sh
python -m talet sample.exif
```

From code:

```python
from main import run

code = run(["--stop", "sample.exif"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Checks

- EXIF date-times have no time zone unless the offset tags are present.
- XMP and IPTC can hold conflicting values for the same field.
- EXIF orientation means stored pixels may be rotated relative to display.
- Metadata can leak location and device details when images are shared.

## Setup

```sh
pip install git+https://github.com/gomyx/tupim
```

Zero dependencies; requires Python 3.10 or newer.

## Command-line options

| Option | Effect |
|---|---|
| `--stop` | halt after the first failing check |
| `--no-output` | only the exit status matters |
| `--first N` | check only the first N tags |
| `--from-stdin` | take input on standard input |
| `--json` | emit a JSON array of findings |

## Not supported

Regional variants are recognised but not normalised.

## Reporting issues

Open an issue with the smallest tag that shows the problem.

## Reference

GPS coordinates in EXIF are rationals in degrees, minutes and seconds. Resizing tools often drop metadata silently. EXIF date-times have no time zone unless the offset tags are present. XMP and IPTC can hold conflicting values for the same field. EXIF orientation means stored pixels may be rotated relative to display. Metadata can leak location and device details when images are shared.

## Example run

```
[WARN] talet tag=1 GPS coordinates in EXIF are rationals in degrees, minutes an
[FIXABLE] talet tag=2 resizing tools often drop metadata silently
[OK] talet tag=3 EXIF date-times have no time zone unless the offset tags are
[WARN] talet tag=4 XMP and IPTC can hold conflicting values for the same field
[WARN] talet tag=5 EXIF orientation means stored pixels may be rotated relative
[FIXABLE] talet tag=6 metadata can leak location and device details when images ar
[FIXABLE] talet tag=7 GPS coordinates in EXIF are rationals in degrees, minutes an
[OK] talet tag=8 resizing tools often drop metadata silently
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Fails closed; options open it up. Everything is a command-line option. Stable ordering of results.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

talet only handles xmp sort for image metadata. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
