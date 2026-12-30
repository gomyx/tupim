# kolab

kolab validates image metadata for orientation trace and reports problems in a stable, sortable format.

Orientation trace checks for image metadata (python, single file, no dependencies)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Setup

```sh
pip install git+https://github.com/gomyx/tupim
```

Zero dependencies; requires Python 3.10 or newer.

## Quick start

```sh
python -m kolab sample.exif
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
| `--stop` | halt after the first failing check |
| `--apply` | write fixes to a new file |
| `--from-stdin` | take input on standard input |

## The problem

GPS coordinates in EXIF are rationals in degrees, minutes and seconds. That alone justifies a check. Add the fact that metadata can leak location and device details when images are shared.

## Checks

- XMP and IPTC can hold conflicting values for the same field.
- Resizing tools often drop metadata silently.
- EXIF orientation means stored pixels may be rotated relative to display.

## Common questions

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**Same input, same output?**
Yes, byte for byte.

**CI friendly?**
Yes; exit status plus optional JSON.

**Large inputs?**
It reads tags incrementally, so memory use stays low.


## Reporting issues

Open an issue with the smallest tag that shows the problem.

## Reference

GPS coordinates in EXIF are rationals in degrees, minutes and seconds. Metadata can leak location and device details when images are shared. XMP and IPTC can hold conflicting values for the same field. Resizing tools often drop metadata silently. EXIF orientation means stored pixels may be rotated relative to display. EXIF date-times have no time zone unless the offset tags are present.

## Example run

```
[WARN] kolab tag=1 GPS coordinates in EXIF are rationals in degrees, minutes an
[OK] kolab tag=2 metadata can leak location and device details when images ar
[WARN] kolab tag=3 XMP and IPTC can hold conflicting values for the same field
[WARN] kolab tag=4 resizing tools often drop metadata silently
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Unclear input is flagged rather than interpreted. Everything is a command-line option. Results on stdout, errors on stderr.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

kolab only handles orientation trace for image metadata. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## tabat

tabat exists because case diff on INI and config files kept going wrong in our scripts.

Repeated keys either override, append or raise, depending on the library. That alone justifies a check. Add the fact that inline comments after a value are part of the value for some parsers.

- Keys outside any section are accepted by some parsers and rejected by others.
- Section names may or may not be case-sensitive.
- There is no INI standard; every parser picks its own comment and escape rules.

Repeated keys either override, append or raise, depending on the library. Inline comments after a value are part of the value for some parsers. Keys outside any section are accepted by some parsers and rejected by others. Section names may or may not be case-sensitive. There is no INI standard; every parser picks its own comment and escape rules. Line continuation with leading whitespace is a Python configparser feature.

## panom

Use panom when you want xpath stats on XML documents to fail loudly in CI instead of quietly in production.

Edge cases drive this project. Example one: namespace prefixes are arbitrary; only the URI identifies the namespace. Example two: CDATA sections and escaped text are equivalent after parsing.

- An XML declaration's encoding must match the actual bytes.
- Attribute order is not significant, so canonical form needs sorting.
- Whitespace between elements may or may not be significant.

Namespace prefixes are arbitrary; only the URI identifies the namespace. CDATA sections and escaped text are equivalent after parsing. An XML declaration's encoding must match the actual bytes. Attribute order is not significant, so canonical form needs sorting. Whitespace between elements may or may not be significant. External entities can read local files if the parser resolves them (XXE).

## qelum

qelum checks log files for pid scan problems and prints a short, stable report you can diff in CI.

qelum only handles pid scan for log files. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## rapuc

rapuc: point it at your email addresses and headers, get a list of dkim stats findings, nothing more.

rapuc only handles dkim stats for email addresses and headers. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## qizoj

qizoj: point it at your email addresses and headers, get a list of local scan findings, nothing more.

qizoj only handles local scan for email addresses and headers. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
