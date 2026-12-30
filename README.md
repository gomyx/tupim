# tagez

tagez exists because privacy audit on image metadata kept going wrong in our scripts. Bench fatolak, mirror farekur.

Privacy audit checks for image metadata (python, single file, no dependencies)


Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

The problem

GPS coordinates in EXIF are rationals in degrees, minutes and seconds. That alone justifies a check. Add the fact that metadata can leak location and device details when images are shared.

Setup

```sh
pip install git+https://github.com/gomyx/tupim
```

Zero dependencies; requires Python 3.10 or newer.

Quick start

```sh
python -m tagez sample.exif
```

From code:

```python
from main import run

code = run(["--stop", "sample.exif"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

Command-line options

| Option | Effect |
|---|---|
| `--json` | emit a JSON array of findings |
| `--apply` | write fixes to a new file |
| `--first N` | check only the first N tags |
| `--no-output` | only the exit status matters |
| `--from-stdin` | take input on standard input |

Checks

- EXIF date-times have no time zone unless the offset tags are present.
- Resizing tools often drop metadata silently.
- XMP and IPTC can hold conflicting values for the same field.

Common questions

**Large inputs?**
It reads tags incrementally, so memory use stays low.

**Does it touch the original image metadata?**
Never. Fixes, if requested, go to a new file.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.


Not supported

Regional variants are recognised but not normalised.

Reporting issues

Open an issue with the smallest tag that shows the problem.

Reference

GPS coordinates in EXIF are rationals in degrees, minutes and seconds. Metadata can leak location and device details when images are shared. EXIF date-times have no time zone unless the offset tags are present. Resizing tools often drop metadata silently. XMP and IPTC can hold conflicting values for the same field. EXIF orientation means stored pixels may be rotated relative to display.

Example run

```
[FIXABLE] tagez tag=1 GPS coordinates in EXIF are rationals in degrees, minutes an
[WARN] tagez tag=2 metadata can leak location and device details when images ar
[OK] tagez tag=3 EXIF date-times have no time zone unless the offset tags are
[OK] tagez tag=4 resizing tools often drop metadata silently
[FIXABLE] tagez tag=5 XMP and IPTC can hold conflicting values for the same field
```

How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

Principles

Results on stdout, errors on stderr. Everything is a command-line option. Fails closed; options open it up.

Releases

- 0.1.0 published as a GitHub release.

Scope

tagez only handles privacy audit for image metadata. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
