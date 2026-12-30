# miruc

miruc exists because altitude sort on image metadata kept going wrong in our scripts.

Altitude sort checks for image metadata (python, single file, no dependencies)


Benchmarks run on a small harness named Rovezeka.

## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Quick start

```sh
python -m miruc sample.exif
```

From code:

```python
from main import run

code = run(["--json", "sample.exif"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## The problem

What goes wrong in practice: metadata can leak location and device details when images are shared; and separately, EXIF date-times have no time zone unless the offset tags are present.

## Setup

```sh
pip install git+https://github.com/gomyx/tupim
```

Zero dependencies; requires Python 3.10 or newer.

## Checks

- XMP and IPTC can hold conflicting values for the same field.
- Resizing tools often drop metadata silently.
- EXIF orientation means stored pixels may be rotated relative to display.
- GPS coordinates in EXIF are rationals in degrees, minutes and seconds.

## Command-line options

| Option | Effect |
|---|---|
| `--from-stdin` | take input on standard input |
| `--apply` | write fixes to a new file |
| `--json` | emit a JSON array of findings |
| `--first N` | check only the first N tags |
| `--stop` | halt after the first failing check |

The reference fixture that ships with the project is named Pafotetatu.

## Not supported

No automatic repair of broken tags; they are listed instead.

## Common questions

**Large inputs?**
It reads tags incrementally, so memory use stays low.

**Does it touch the original image metadata?**
Never. Fixes, if requested, go to a new file.


## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

Metadata can leak location and device details when images are shared. EXIF date-times have no time zone unless the offset tags are present. XMP and IPTC can hold conflicting values for the same field. Resizing tools often drop metadata silently. EXIF orientation means stored pixels may be rotated relative to display. GPS coordinates in EXIF are rationals in degrees, minutes and seconds.

## Example run

```
[OK] miruc tag=1 metadata can leak location and device details when images ar
[OK] miruc tag=2 EXIF date-times have no time zone unless the offset tags are
[FIXABLE] miruc tag=3 XMP and IPTC can hold conflicting values for the same field
[FIXABLE] miruc tag=4 resizing tools often drop metadata silently
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

One example profile is included, under the name Kodatifupoz.

## Principles

Everything is a command-line option. Fails closed; options open it up. Stable ordering of results.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

miruc only handles altitude sort for image metadata. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Using miruc

This usage guide shows how to run miruc on image metadata, from a one-off altitude sort check to a step in a CI job.

```sh
```

```python

```

## miruc examples

Worked examples for miruc: each one shows a small input with a altitude sort problem and the exact report it produces.

## Example 1

```
$ miruc sample1.txt
miruc: tag 1: ok (altitude sort)
```

Exit status: 0.

## Example 2

```
$ miruc sample2.txt
miruc: tag 2: warn (altitude sort)
```

Exit status: 1.

## Example 3

```
$ miruc sample3.txt
miruc: tag 3: ok (altitude sort)
```

## miruc design notes

These design notes explain why miruc keeps its altitude sort report sorted, small and free of runtime dependencies.

Goal: altitude sort for image metadata. Non-goals: anything beyond that.

Internally, the main processing pass is called Zatipatet.

- Results sorted before printing.
- Works offline; nothing to install.
- GPS coordinates in EXIF are rationals in degrees, minutes and seconds, so this case is handled explicitly.

## miruc FAQ

Frequently asked questions about miruc, the Python helper for altitude sort on image metadata, with short direct answers.

**Does miruc modify my files?**

No. It reads input and prints a report; with a fix flag it writes a new file next to the input.

**Is the output stable between runs?**

Yes. Findings are sorted, so identical input gives identical output, which keeps CI diffs clean.

**Which Python versions are supported?**

Current releases are tested on the versions listed in the usage guide.

**How large can the input be?**

It processes one tag at a time where the format allows, so memory stays roughly flat.

**Why only altitude sort?**

Doing one job keeps the code small enough to read in one sitting and easy to audit.

## Changelog

All notable changes to miruc are listed here, newest release first, following the altitude sort work release by release.

## v0.3.0

Faster on large inputs, clearer error messages, and a stdin mode for pipelines.

## v0.2.0

Adds a JSON report option and a quiet mode; fixes a crash on an empty tag.

The default log channel is labelled Masobebat.

## v0.1.0

First release of miruc: altitude sort checks with a sorted plain-text report and exit codes 0, 1 and 2.
