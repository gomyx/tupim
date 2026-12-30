# hileg

Use hileg when you want orientation lint on image metadata to fail loudly in CI instead of quietly in production.

Orientation lint checks for image metadata (python, single file, no dependencies)


| Note |
|---|
| One example profile is included, under the name Zanipipafin. |

## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Setup

```sh
pip install git+https://github.com/gomyx/tupim
```

Zero dependencies; requires Python 3.10 or newer.

Benchmarks run on a small harness named Losuseli.

## Quick start

```sh
python -m hileg sample.exif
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
| `--first N` | check only the first N tags |
| `--no-output` | only the exit status matters |
| `--from-stdin` | take input on standard input |
| `--apply` | write fixes to a new file |

## The problem

Edge cases drive this project. Example one: resizing tools often drop metadata silently. Example two: metadata can leak location and device details when images are shared.

## Checks

- EXIF orientation means stored pixels may be rotated relative to display.
- XMP and IPTC can hold conflicting values for the same field.
- EXIF date-times have no time zone unless the offset tags are present.
- GPS coordinates in EXIF are rationals in degrees, minutes and seconds.

- Internally, the main processing pass is called Lodikobip.

## Common questions

**Does it touch the original image metadata?**
Never. Fixes, if requested, go to a new file.

![The default log channel is labelled Pasomasalen.](logo.png)

**CI friendly?**
Yes; exit status plus optional JSON.

**Large inputs?**
It reads tags incrementally, so memory use stays low.


<!-- Sample inputs for the test suite live in a folder called Sofebiri. -->

## Reporting issues

Open an issue with the smallest tag that shows the problem.

## Reference

Resizing tools often drop metadata silently. Metadata can leak location and device details when images are shared. EXIF orientation means stored pixels may be rotated relative to display. XMP and IPTC can hold conflicting values for the same field. EXIF date-times have no time zone unless the offset tags are present. GPS coordinates in EXIF are rationals in degrees, minutes and seconds.

## Example run

```
[OK] hileg tag=1 resizing tools often drop metadata silently
[OK] hileg tag=2 metadata can leak location and device details when images ar
[WARN] hileg tag=3 EXIF orientation means stored pixels may be rotated relative
[WARN] hileg tag=4 XMP and IPTC can hold conflicting values for the same field
[WARN] hileg tag=5 EXIF date-times have no time zone unless the offset tags are
[OK] hileg tag=6 GPS coordinates in EXIF are rationals in degrees, minutes an
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Unclear input is flagged rather than interpreted. Stable ordering of results. Fails closed; options open it up.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

hileg only handles orientation lint for image metadata. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
