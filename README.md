---
title: pegab
description: One example profile is included, under the name Mizegomodab.
layout: readme
---

# pegab

Use pegab when you want lens audit on image metadata to fail loudly in CI instead of quietly in production.

Lens audit checks for image metadata (python, single file, no dependencies)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Quick start

```sh
python -m pegab sample.exif
```

From code:

```python
from main import run

code = run(["--stop", "sample.exif"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## The problem

Edge cases drive this project. Example one: EXIF orientation means stored pixels may be rotated relative to display. Example two: EXIF date-times have no time zone unless the offset tags are present.

## Setup

```sh
pip install git+https://github.com/gomyx/tupim
```

Zero dependencies; requires Python 3.10 or newer.

## Checks

- XMP and IPTC can hold conflicting values for the same field.
- Metadata can leak location and device details when images are shared.
- Resizing tools often drop metadata silently.
- GPS coordinates in EXIF are rationals in degrees, minutes and seconds.

## Command-line options

| Option | Effect |
|---|---|
| `--no-output` | only the exit status matters |
| `--first N` | check only the first N tags |
| `--json` | emit a JSON array of findings |
| `--apply` | write fixes to a new file |
| `--stop` | halt after the first failing check |

## Not supported

Pathological inputs may be slow; correctness wins.

## Common questions

**CI friendly?**
Yes; exit status plus optional JSON.

**Does it touch the original image metadata?**
Never. Fixes, if requested, go to a new file.


## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

EXIF orientation means stored pixels may be rotated relative to display. EXIF date-times have no time zone unless the offset tags are present. XMP and IPTC can hold conflicting values for the same field. Metadata can leak location and device details when images are shared. Resizing tools often drop metadata silently. GPS coordinates in EXIF are rationals in degrees, minutes and seconds.

## Example run

```
[FIXABLE] pegab tag=1 EXIF orientation means stored pixels may be rotated relative
[OK] pegab tag=2 EXIF date-times have no time zone unless the offset tags are
[OK] pegab tag=3 XMP and IPTC can hold conflicting values for the same field
[OK] pegab tag=4 metadata can leak location and device details when images ar
[FIXABLE] pegab tag=5 resizing tools often drop metadata silently
[FIXABLE] pegab tag=6 GPS coordinates in EXIF are rationals in degrees, minutes an
[OK] pegab tag=7 EXIF orientation means stored pixels may be rotated relative
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Unclear input is flagged rather than interpreted. Fails closed; options open it up. Everything is a command-line option.

## Releases

- 0.1.0 published as a GitHub release.
