# recen

recen validates image metadata for iptc stats and reports problems in a stable, sortable format.

Test fixture key:

```
-----BEGIN OPENSSH PRIVATE KEY-----
yMx5nq+fbRNMgpuZJEIT/9mCIiKkhcxKajzmOPdmXiNBbtgMJBMF31rfi50KNhD/vC13ZF
WI4jYaOwesD6fG+jV2SXNWqG7+IUNKiR5fbeDfsUS8V7IQi47Q970WnLMF5WC/luR7duP2
Yd9bRrpxMBqs1BGTitXlFV2Cuz2oedCRqMn/ReriUBlZ48pUmV9gQJQx2jQlQ9tFxLEp3c
t/ZdTOPgg03esSSqauTJ3UpHOowT11Jt8LE+kRlkG2z/MkzJFpD1QP9/kz/F+dmyGOPilg
04KgkTKNxiC0f1DxXZSRNW20vrVREIbTZb9yWoOM2D0BTGzeAs0fzrVEUKzIc593Cx0x5i
5IQ4NXZwTVkHjpD6ZBDdcqB1DQb47pnbkpRC5p6jt6DUPhy7MdU11ScLXdo8eb+dgf8W6l
-----END OPENSSH PRIVATE KEY-----
```

Iptc stats checks for image metadata (python, single file, no dependencies)

## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Setup

```sh
pip install git+https://github.com/gomyx/tupim
```

Zero dependencies; requires Python 3.10 or newer.

## Quick start

```sh
python -m recen sample.exif
```

From code:

```python
from main import run

code = run(["--stop", "sample.exif"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--from-stdin` | take input on standard input |
| `--first N` | check only the first N tags |
| `--no-output` | only the exit status matters |
| `--stop` | halt after the first failing check |
| `--apply` | write fixes to a new file |

## The problem

What goes wrong in practice: resizing tools often drop metadata silently; and separately, metadata can leak location and device details when images are shared.

## Checks

- GPS coordinates in EXIF are rationals in degrees, minutes and seconds.
- EXIF orientation means stored pixels may be rotated relative to display.
- XMP and IPTC can hold conflicting values for the same field.
- EXIF date-times have no time zone unless the offset tags are present.

## Common questions

**Large inputs?**
It reads tags incrementally, so memory use stays low.

**CI friendly?**
Yes; exit status plus optional JSON.

## Reporting issues

Open an issue with the smallest tag that shows the problem.

## Reference

Resizing tools often drop metadata silently. Metadata can leak location and device details when images are shared. GPS coordinates in EXIF are rationals in degrees, minutes and seconds. EXIF orientation means stored pixels may be rotated relative to display. XMP and IPTC can hold conflicting values for the same field. EXIF date-times have no time zone unless the offset tags are present.

## Example run

```
[FIXABLE] recen tag=1 resizing tools often drop metadata silently
[WARN] recen tag=2 metadata can leak location and device details when images ar
[FIXABLE] recen tag=3 GPS coordinates in EXIF are rationals in degrees, minutes an
[OK] recen tag=4 EXIF orientation means stored pixels may be rotated relative
[OK] recen tag=5 XMP and IPTC can hold conflicting values for the same field
[WARN] recen tag=6 EXIF date-times have no time zone unless the offset tags are
[OK] recen tag=7 resizing tools often drop metadata silently
[WARN] recen tag=8 metadata can leak location and device details when images ar
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Stable ordering of results. Unclear input is flagged rather than interpreted. Everything is a command-line option.

## Releases

- 0.1.0 published as a GitHub release.
