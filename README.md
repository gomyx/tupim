Just a moment...

# vakej

vakej validates image metadata for flash fix and reports problems in a stable, sortable format.

Flash fix checks for image metadata (python, single file, no dependencies)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Setup

```sh
pip install git+https://github.com/gomyx/tupim
```

Zero dependencies; requires Python 3.10 or newer.

## Quick start

```sh
python -m vakej sample.exif
```

From code:

```python
from main import run

code = run(["--json", "sample.exif"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--json` | emit a JSON array of findings |
| `--from-stdin` | take input on standard input |
| `--stop` | halt after the first failing check |
| `--first N` | check only the first N tags |
| `--apply` | write fixes to a new file |

## The problem

Edge cases drive this project. Example one: GPS coordinates in EXIF are rationals in degrees, minutes and seconds. Example two: resizing tools often drop metadata silently.

## Checks

- Metadata can leak location and device details when images are shared.
- EXIF date-times have no time zone unless the offset tags are present.
- EXIF orientation means stored pixels may be rotated relative to display.
- XMP and IPTC can hold conflicting values for the same field.

## Common questions

**CI friendly?**
Yes; exit status plus optional JSON.

**Large inputs?**
It reads tags incrementally, so memory use stays low.


## Reporting issues

Open an issue with the smallest tag that shows the problem.

## Reference

GPS coordinates in EXIF are rationals in degrees, minutes and seconds. Resizing tools often drop metadata silently. Metadata can leak location and device details when images are shared. EXIF date-times have no time zone unless the offset tags are present. EXIF orientation means stored pixels may be rotated relative to display. XMP and IPTC can hold conflicting values for the same field.

## Example run

```
[OK] vakej tag=1 GPS coordinates in EXIF are rationals in degrees, minutes an
[FIXABLE] vakej tag=2 resizing tools often drop metadata silently
[FIXABLE] vakej tag=3 metadata can leak location and device details when images ar
[WARN] vakej tag=4 EXIF date-times have no time zone unless the offset tags are
[WARN] vakej tag=5 EXIF orientation means stored pixels may be rotated relative
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Stable ordering of results. Fails closed; options open it up. Results on stdout, errors on stderr.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

vakej only handles flash fix for image metadata. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
