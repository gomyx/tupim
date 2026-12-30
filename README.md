# guxix

Use guxix when you want gps fix on image metadata to fail loudly in CI instead of quietly in production.

Gps fix checks for image metadata (python, single file, no dependencies)

## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Quick start

```sh
python -m guxix sample.exif
```

| Point 1 |
|--------|
| From code: |

```python
from main import run

code = run(["--apply", "sample.exif"])
raise SystemExit(code)
```

| Point 2 |
|--------|
| Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read. |

## The problem

| Point 3 |
|--------|
| What goes wrong in practice: EXIF orientation means stored pixels may be rotated relative to display; and separately, resizing tools often drop metadata silently. |

## Setup

```sh
pip install git+https://github.com/gomyx/tupim
```

| Point 4 |
|--------|
| Zero dependencies; requires Python 3.10 or newer. |

## Checks

- Metadata can leak location and device details when images are shared.
- GPS coordinates in EXIF are rationals in degrees, minutes and seconds.
- EXIF date-times have no time zone unless the offset tags are present.

## Command-line options

| Option | Effect |
|---|---|
| `--stop` | halt after the first failing check |
| `--from-stdin` | take input on standard input |
| `--apply` | write fixes to a new file |
| `--no-output` | only the exit status matters |

## Not supported

| Point 5 |
|--------|
| Regional variants are recognised but not normalised. |

## Common questions

**Large inputs?**
It reads tags incrementally, so memory use stays low.

**CI friendly?**
Yes; exit status plus optional JSON.

**Same input, same output?**
Yes, byte for byte.

## Reporting issues

| Point 6 |
|--------|
| Open an issue with the smallest tag that shows the problem. |

## Reference

| Point 7 |
|--------|
| EXIF orientation means stored pixels may be rotated relative to display. |
| Resizing tools often drop metadata silently. |
| Metadata can leak location and device details when images are shared. |
| GPS coordinates in EXIF are rationals in degrees, minutes and seconds. |
| EXIF date-times have no time zone unless the offset tags are present. |
| XMP and IPTC can hold conflicting values for the same field. |

## Example run

```
[FIXABLE] guxix tag=1 EXIF orientation means stored pixels may be rotated relative
[OK] guxix tag=2 resizing tools often drop metadata silently
[WARN] guxix tag=3 metadata can leak location and device details when images ar
[OK] guxix tag=4 GPS coordinates in EXIF are rationals in degrees, minutes an
[WARN] guxix tag=5 EXIF date-times have no time zone unless the offset tags are
```

## How it is tested

| Point 8 |
|--------|
| Tests run every check against small inputs and compare the result with a golden file. |
| Regressions get a new golden file. |

## Principles

| Point 9 |
|--------|
| Stable ordering of results. |
| Results on stdout, errors on stderr. |
| Unclear input is flagged rather than interpreted. |

## Releases

- 0.1.0 published as a GitHub release.

## Scope

| Point 10 |
|---------|
| guxix only handles gps fix for image metadata. |
| Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable. |
